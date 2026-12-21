import Icon from './Icon';

const InputHelp = () => `
  <div class="waykeecom-input-label__help">
    <button class="waykeecom-input-label__help-btn" title="Vad betyder detta?">
      <span class="waykeecom-sr-only">Visa hjälp</span>
      ${Icon('circle-question-mark')}
    </button>
  </div>
`;

export default InputHelp;
