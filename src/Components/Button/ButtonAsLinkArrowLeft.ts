import Icon from '../../Templates/Icon';
import HtmlNode from '../Extension/HtmlNode';

interface ButtonAsLinkArrowLeftProps {
  readonly title: string;
  readonly id?: string;
  disabled?: boolean;
  readonly onClick?: (e: Event) => void;
}

class ButtonAsLinkArrowLeft extends HtmlNode {
  private readonly props: ButtonAsLinkArrowLeftProps;

  constructor(element: HTMLDivElement | null, props: ButtonAsLinkArrowLeftProps) {
    super(element);
    this.props = props;
    this.render();
  }

  disabled(disable: boolean) {
    this.props.disabled = !disable;
    this.render();
  }

  render() {
    const { title, id, disabled, onClick } = this.props;
    this.node.innerHTML = `
      <button
        ${id ? `id="${id}"` : ''}
        title="${title}"
        class="waykeecom-link waykeecom-link--has-content"
        ${disabled ? `disabled=""` : ''}
      >
        <span class="waykeecom-link__content">
          ${Icon('arrow-left')}
        </span>
        <span class="waykeecom-link__content">${title}</span>
      </button>
    `;
    if (onClick) {
      this.node.querySelector<HTMLButtonElement>('button')?.addEventListener('click', onClick);
    }
  }
}

export default ButtonAsLinkArrowLeft;
