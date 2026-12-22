export function trapFocus(modalElement: HTMLElement) {
  // The modal node is reused when the widget re-renders; listen only once
  if (modalElement.dataset.waykeecomTrapFocus) return;
  modalElement.dataset.waykeecomTrapFocus = 'true';

  modalElement.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Tab') {
      const focusableSelector =
        'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const focusableElements = modalElement.querySelectorAll<HTMLElement>(focusableSelector);
      if (focusableElements.length === 0) return;
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  });
}
