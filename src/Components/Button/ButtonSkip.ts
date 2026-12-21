import Icon from '../../Templates/Icon';
import HtmlNode from '../Extension/HtmlNode';

interface ButtonSkipProps {
  title: string;
  id?: string;
  onClick?: (e: Event) => void;
}

class ButtonSkip extends HtmlNode {
  private readonly props: ButtonSkipProps;

  constructor(element: HTMLDivElement | null, props: ButtonSkipProps) {
    super(element);
    this.props = props;
    this.render();
  }

  render() {
    const { title, id, onClick } = this.props;

    this.node.innerHTML = `
      <button
        type="button"
        ${id ? `id="${id}"` : ''}
        title="${title}"
        class="waykeecom-button waykeecom-button--full-width waykeecom-button--action-clear"
      >
      <span class="waykeecom-button__content">
          ${Icon('redo-2')}
        </span>
        <span class="waykeecom-button__content">${title}</span>
      </button>
    `;
    if (onClick) {
      this.node.querySelector<HTMLButtonElement>('button')?.addEventListener('click', onClick);
    }
  }
}

export default ButtonSkip;
