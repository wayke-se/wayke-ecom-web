import Icon, { IconName } from './Icon';

type Tones = 'success' | 'warning' | 'error' | 'info';

interface AlertProps {
  tone?: Tones;
  children?: string | Element;
  polite?: boolean;
}

const ICONS: Record<Tones, IconName> = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-alert',
};

/** An inline message: an icon and the text in the tone's colour, no box. */
const Alert = ({ tone, children, polite }: AlertProps) => `
  <div class="waykeecom-alert ${tone ? `waykeecom-alert--${tone}` : ''}" role="${polite ? 'status' : 'alert'}" ${polite ? 'aria-live="polite"' : ''}>
    <div class="waykeecom-alert__icon">${Icon(ICONS[tone || 'info'], { size: 16 })}</div>
    <div class="waykeecom-alert__content">
     ${children}
    </div>
  </div>
`;

export default Alert;
