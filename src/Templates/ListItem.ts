import i18next from '@i18n';
import Icon from './Icon';

interface ListItemProps {
  title: string;
  active?: boolean;
  completed?: boolean;
  id: string;
  index: number;
}

const checkIcon = Icon('check', { size: 14 });

const ListItem = (element: HTMLElement, props: ListItemProps) => {
  const { title, active, completed, id, index } = props;
  const existingListItem = document.getElementById(id);

  const item = existingListItem ? existingListItem : document.createElement('li');

  if (!existingListItem) {
    item.setAttribute('id', id);
  }

  const className = ['waykeecom-stepper__item'];
  item.removeAttribute('aria-current');

  if (active) {
    className.push('waykeecom-stepper__item--is-active');
    item.setAttribute('aria-current', 'step');
  } else if (completed) {
    className.push('waykeecom-stepper__item--is-complete');
  } else {
    className.push('waykeecom-stepper__item--is-disabled');
  }

  item.className = className.join(' ');
  item.innerHTML = `
    <div class="waykeecom-stepper__header">
      <span class="waykeecom-stepper__marker" aria-hidden="true">
        ${completed && !active ? checkIcon : index}
      </span>
      <h3 class="waykeecom-stepper__title">
        <span class="waykeecom-sr-only">${i18next.t('glossary.step', { index })}: </span>${title}${
          completed && !active
            ? ` <span class="waykeecom-sr-only">(${i18next.t('glossary.completed')})</span>`
            : ''
        }
      </h3>
    </div>
    <div class="waykeecom-stepper__body"></div>
  `;

  if (!existingListItem) {
    element.appendChild(item);
  }

  const content = item.querySelector<HTMLDivElement>('.waykeecom-stepper__body');
  if (!content) throw 'Err no element';
  return content;
};

export default ListItem;
