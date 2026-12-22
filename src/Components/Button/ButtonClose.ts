import Icon from '../../Templates/Icon';
import HtmlNode from '../Extension/HtmlNode';

interface ButtonCloseProps {
  readonly title: string;
  readonly id?: string;
  readonly onClick?: (e: Event) => void;
}

class ButtonClose extends HtmlNode {
  private readonly props: ButtonCloseProps;

  constructor(element: HTMLElement | null, props: ButtonCloseProps) {
    super(element);
    this.props = props;
    this.render();
  }

  render() {
    const { title, id, onClick } = this.props;

    this.node.innerHTML = `
      <button
        title="${title}"
        ${id ? `id="${id}"` : ''}
        class="waykeecom-modal__close-btn"
      >
        <span class="waykeecom-sr-only">${title}</span>
        ${Icon('x', { size: 20 })}
      </button>
    `;
    if (onClick) {
      this.node.querySelector<HTMLButtonElement>('button')?.addEventListener('click', onClick);
    }
  }
}

export default ButtonClose;
