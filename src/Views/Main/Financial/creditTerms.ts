import i18next from '@i18n';
import { PaymentLookup } from '../../../@types/PaymentLookup';
import { IPaymentCreditTerms } from '../../../sdk';
import { KeyValueListItemProps } from '../../../Templates/KeyValueListItem';
import { prettyNumber, prettyRate } from '../../../Utils/format';

/**
 * The loan figures the consumer credit law (2026:1011) wants shown wherever a loan's
 * monthly cost is: the effective rate as prominent as the cost, and a representative
 * example that is never hidden.
 */

const money = (value: number) => prettyNumber(value, { postfix: 'kr' });

/** The recalculation's terms, falling back to the option as it was loaded. */
export const creditTermsOf = (
  lookup: PaymentLookup,
  loaded?: PaymentLookup
): IPaymentCreditTerms => {
  const a = lookup.creditTerms;
  const b = loaded?.creditTerms;
  return {
    totalAmountToPay: a?.totalAmountToPay ?? b?.totalAmountToPay,
    numberOfInstallments: a?.numberOfInstallments ?? b?.numberOfInstallments,
    finalPayment: a?.finalPayment ?? b?.finalPayment,
    registrationFee: a?.registrationFee ?? b?.registrationFee,
    totalVehicleCost: a?.totalVehicleCost ?? b?.totalVehicleCost,
    financialInstitution: a?.financialInstitution ?? b?.financialInstitution,
    interestType: a?.interestType ?? b?.interestType,
    intermediaryRole: a?.intermediaryRole ?? b?.intermediaryRole,
  };
};

/** The nominal rate with its type when known: 6,95 % rörlig. */
export const interestWithType = (lookup: PaymentLookup, terms: IPaymentCreditTerms) => {
  const rate = prettyRate(lookup.interests.interest);
  return terms.interestType
    ? `${rate} ${i18next.t(`creditTerms.interestType.${terms.interestType}`)}`
    : rate;
};

/** The admin fee, when there is one: the monthly cost includes it. */
export const feeIncludedText = (lookup: PaymentLookup) => {
  const fee = lookup.fees.administrationFee;
  return fee
    ? i18next.t('creditTerms.feeIncluded', {
        fee: prettyNumber(fee, { postfix: i18next.t('creditTerms.perMonth') }),
      })
    : undefined;
};

export const representativeExample = (
  lookup: PaymentLookup,
  terms: IPaymentCreditTerms,
  sellerName?: string
): KeyValueListItemProps[] => {
  const t = (key: string, options: Record<string, unknown> = {}) =>
    i18next.t(`creditTerms.${key}`, options) as string;
  const duration = lookup.durationSpec.current;
  const residualPercent = Math.round((lookup.residualValueSpec?.current || 0) * 10000) / 100;
  const finalPayment = terms.finalPayment ?? lookup.totalResidualValue;
  const { setupFee, administrationFee } = lookup.fees;
  const institution = terms.financialInstitution;

  const rows: (KeyValueListItemProps | false)[] = [
    !!lookup.price && { key: t('cashPrice'), value: money(lookup.price) },
    { key: t('downPayment'), value: money(lookup.downPaymentSpec.current) },
    !!lookup.creditAmount && { key: t('loanAmount'), value: money(lookup.creditAmount) },
    { key: t('interest'), value: interestWithType(lookup, terms) },
    { key: t('effectiveInterest'), value: prettyRate(lookup.interests.effectiveInterest) },
    { key: t('repaymentPeriod'), value: `${duration} ${t('months')}` },
    {
      key: t('instalments'),
      value: `${terms.numberOfInstallments ?? duration} × ${money(lookup.costs.monthlyCost)}`,
    },
    !!finalPayment && {
      key: t('finalPayment', { percent: residualPercent }),
      value: money(finalPayment),
    },
    { key: t('setupFee'), value: money(setupFee ?? 0) },
    !!terms.registrationFee && { key: t('registrationFee'), value: money(terms.registrationFee) },
    {
      key: t('administrationFee'),
      value: prettyNumber(administrationFee ?? 0, { postfix: t('perMonth') }),
    },
    { key: t('totalCreditCost'), value: money(lookup.costs.totalCreditCost) },
    !!terms.totalAmountToPay && {
      key: t('totalAmountToPay'),
      value: money(terms.totalAmountToPay),
    },
    !!terms.totalVehicleCost && { key: t('totalCost'), value: money(terms.totalVehicleCost) },
    !!institution && { key: t('creditor'), value: institution },
    !!terms.intermediaryRole &&
      !!sellerName && {
        key: t('creditIntermediary'),
        value: t(`intermediary.${terms.intermediaryRole}`, {
          seller: sellerName,
          institution: institution || '',
        }),
      },
  ];

  return rows.filter((row): row is KeyValueListItemProps => !!row);
};
