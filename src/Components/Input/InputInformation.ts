import i18next from '@i18n';
import Icon from '../../Templates/Icon';
import HtmlNode from '../Extension/HtmlNode';

const helpClassName = 'waykeecom-input-label__help';
const foldoutClassName = 'waykeecom-input-label__foldout';

interface InputInformationProps {
  readonly information?: string;
  readonly onClickInformation?: (visible: boolean) => void;
}

class InputInformation extends HtmlNode {
  private readonly props: InputInformationProps;
  private open: boolean = false;

  constructor(element: HTMLElement | null | undefined, props: InputInformationProps) {
    super(element);
    this.props = props;

    this.render();
  }

  onClick() {
    this.open = !this.open;
    if (this.props.onClickInformation) {
      this.props.onClickInformation(this.open);
    }
    this.render();
    // The render replaced the button: keep keyboard focus on it
    this.node.querySelector<HTMLButtonElement>('.waykeecom-input-label__help-btn')?.focus();
  }

  render() {
    const { information } = this.props;
    if (information) {
      const existHelp = this.node.querySelector(`.${helpClassName}`);
      const existFoldout = this.node.querySelector(`.${foldoutClassName}`);

      const label = existHelp || document.createElement('div');
      if (!existHelp) {
        label.className = helpClassName;
      }

      if (this.open) {
        label.innerHTML = `
          <button type="button" aria-expanded="true" class="waykeecom-input-label__help-btn" title="${i18next.t('glossary.whatDoesThisMean')}">
            <span class="waykeecom-sr-only">${i18next.t('glossary.closeHelp')}</span>
            ${Icon('circle-x')}
          </button>
        `;
        const informationElement = document.createElement('div');
        informationElement.className = foldoutClassName;
        informationElement.innerHTML = information;
        label.parentNode?.appendChild(informationElement);
      } else {
        existFoldout?.remove();
        label.innerHTML = `
          <button type="button" aria-expanded="false" class="waykeecom-input-label__help-btn" title="${i18next.t('glossary.whatDoesThisMean')}">
            <span class="waykeecom-sr-only">${i18next.t('glossary.showHelp')}</span>
            ${Icon('circle-question-mark')}
          </button>
        `;
      }

      label.querySelector('button')?.addEventListener('click', () => this.onClick());
      if (!existHelp) {
        this.node.appendChild(label);
      }
    }
  }
}

export default InputInformation;
