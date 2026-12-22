import { submitOnEnter } from '../../Utils/submitOnEnter';
import InputRange from './InputRange';

const setup = () => {
  vi.useFakeTimers();
  document.body.innerHTML = `
    <div id="modal">
      <div id="range"></div>
      <button class="waykeecom-button--action">Gå vidare</button>
    </div>`;
  const modal = document.querySelector<HTMLDivElement>('#modal')!;
  const proceed = vi.fn();
  modal.querySelector('button')!.addEventListener('click', proceed);
  submitOnEnter(modal);

  const committed: string[] = [];
  const range = new InputRange(modal.querySelector<HTMLDivElement>('#range'), {
    title: 'Kontantinsats',
    id: 'down-payment',
    name: 'downPayment',
    value: 30000,
    min: 15000,
    max: 75000,
    onChange: (e) => {
      committed.push((e.currentTarget as HTMLInputElement).value);
      range.disabled(true); // as Loan does while it recalculates
    },
  });

  const enter = (value: string) => {
    const field = document.querySelector<HTMLInputElement>('#down-payment-input')!;
    field.focus();
    field.value = value;
    field.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
    );
    vi.runAllTimers();
  };

  return { range, committed, proceed, enter };
};

describe('InputRange, Enter in the number field', () => {
  afterEach(() => vi.useRealTimers());

  it('commits the value once and does not press the step button', () => {
    const { committed, proceed, enter } = setup();
    enter('50000');
    expect(committed).toEqual(['50000']);
    expect(proceed).not.toHaveBeenCalled();
  });

  it('moves focus to the slider when the recalculation is done', () => {
    const { range, enter } = setup();
    enter('50000');
    range.update(50000, 15000, 75000);
    range.disabled(false);
    expect(document.activeElement?.id).toBe('down-payment');
  });

  it('restores the last value when the new one is out of range', () => {
    const { committed, proceed, enter } = setup();
    enter('999999');
    expect(committed).toEqual([]);
    expect(proceed).not.toHaveBeenCalled();
    expect(document.querySelector<HTMLInputElement>('#down-payment-input')!.value).toBe('30000');
    expect(document.activeElement?.id).toBe('down-payment');
  });
});
