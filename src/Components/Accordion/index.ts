import Icon from '../../Templates/Icon';
import HtmlNode from '../Extension/HtmlNode';

interface AccordionProps {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly append?: boolean;
  readonly onClick?: () => void;
}

class Accordion extends HtmlNode {
  private readonly props: AccordionProps;

  constructor(element: HTMLElement | null, props: AccordionProps) {
    super(element, props.append ? { htmlTag: 'div', className: 'waykeecom-accordion' } : undefined);
    this.props = props;

    this.render();
  }

  render() {
    const { title, description, onClick } = this.props;

    const content = `
      <input
        type="checkbox"
        id="${this.props.id}"
        class="waykeecom-accordion__checkbox"
      />
      <label class="waykeecom-accordion__header" for="${this.props.id}">
        <div class="waykeecom-accordion__header-title">${title}</div>
        <div class="waykeecom-accordion__header-icon" aria-hidden="true">
          ${Icon('chevron-down')}
        </div>
      </label>
      <div class="waykeecom-accordion__body">${description}</div>
    `;

    if (this.props.append) {
      this.node.innerHTML = content;
    }

    this.node.innerHTML = `
      ${content}
    `;

    if (onClick) {
      this.node.querySelector('input')?.addEventListener('click', () => onClick());
    }
  }
}

export default Accordion;
