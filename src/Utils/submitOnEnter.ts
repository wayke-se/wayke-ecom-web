const TEXT_TYPES = ['text', 'email', 'tel', 'number', 'search', 'url', 'password', ''];

const isEmptyTextField = (el: HTMLInputElement) =>
  TEXT_TYPES.includes(el.type) && !el.value && !el.disabled && el.getClientRects().length > 0;

/**
 * The step re-renders after its button is pressed, which drops focus on the
 * body. Wait for the next view and put the keyboard in its first empty field,
 * unless something else has taken focus by then.
 */
const focusNextField = (root: HTMLElement) => {
  const started = Date.now();
  const tick = () => {
    const active = document.activeElement;
    if (active && active !== document.body && root.contains(active)) return;
    const next = Array.from(root.querySelectorAll<HTMLInputElement>('input')).find(
      isEmptyTextField
    );
    if (next) {
      next.focus();
    } else if (Date.now() - started < 3000) {
      setTimeout(tick, 100);
    }
  };
  setTimeout(tick, 100);
};

/**
 * Enter in a text field presses the step's main button, as it would in a
 * form. The steps aren't <form>s, so this finds the nearest enabled action
 * button around the field and clicks it once the field's value has settled.
 */
export const submitOnEnter = (root: HTMLElement) => {
  // The modal node is reused when the widget re-renders; listen only once
  if (root.dataset.waykeecomSubmitOnEnter) return;
  root.dataset.waykeecomSubmitOnEnter = 'true';

  root.addEventListener('keydown', (e: KeyboardEvent) => {
    const field = e.target;
    if (
      e.key !== 'Enter' ||
      e.isComposing ||
      !(field instanceof HTMLInputElement) ||
      !TEXT_TYPES.includes(field.type)
    ) {
      return;
    }

    e.preventDefault();
    // Let the field's own handlers validate the value before we look for the button
    field.dispatchEvent(new Event('change', { bubbles: true }));

    setTimeout(() => {
      let scope: HTMLElement | null = field.parentElement;
      while (scope && scope !== root) {
        const button = scope.querySelector<HTMLButtonElement>(
          'button.waykeecom-button--action:not([disabled])'
        );
        if (button) {
          button.click();
          focusNextField(root);
          return;
        }
        scope = scope.parentElement;
      }
    }, 0);
  });
};
