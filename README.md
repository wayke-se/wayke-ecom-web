# Wayke Ecom Web

Repository for Wayke Ecom Web.

## Getting started

**Using npm**

```bash
npm install @wayke-se/ecom-web
```

```js
import WaykeEcomWeb from '@wayke-se/ecom-web';
import '@wayke-se/ecom-web/dist/index.css';

const context = new WaykeEcomWeb({
  id: '36364808-671a-49da-b69a-5e0fc4cfe83e',
  ecomSdkConfig: {
    api: {
      address: 'https://ecom.wayketech.se',
    },
  },
});

constext.start();
```

**Using cdn**
The associated css is injected into head by default once a `new WaykeEcomWeb(...)` is called. This can be turned off by adding `disablecssinjection` to the script tag.

```html
<button id="ecom-button">Start</button>

<script
  type="module"
  src="https://cdn.wayke.se/public-assets/wayke-ecom-web/x.x.x/index.js"
></script>

<script>
  window.addEventListener('DOMContentLoaded', (_) => {
    var context = new WaykeEcomWeb({
      id: '36364808-671a-49da-b69a-5e0fc4cfe83e',
      ecomSdkConfig: {
        api: {
          address: 'https://ecom.wayketech.se',
        },
      },
    });

    document.getElementById('ecom-button').addEventListener('click', () => context.start());
  });
</script>
```

## Full configuration

```js
new WaykeEcomWeb({
  id: '36364808-671a-49da-b69a-5e0fc4cfe83e',
  rootId: 'random-element-id',
  marketCode: 'SE',
  vehicle: {
    title: 'Lorem ipsum',
    shortDescription: 'Lorem ipsum',
    price: 250000,
    imageUrls: ['https://www...', 'https://www...'],
    modelYear: 2013,
    milage: 4900,
    gearBox: 'Automat',
    fuelType: 'Bensin',
  },
  ecomSdkConfig: {
    api: {
      address: 'https://ecom.wayketech.se',
    },
    bankIdThumbprint: '[Dealer Specific BankId Certificate Thumbprint]', // OPTIONAL
  },
  logo: 'https://placehold.co/180x40', // OPTIONAL
  logoX2: 'https://placehold.co/360x80', // OPTIONAL
  onEvent: (view, event, step, data) => // OPTIONAL
    console.log({
      view,
      event,
      step,
      data,
    }),
});
```

### Instance

Instance contains three public methods, `.start()`, `.close()` and `.destroy()`.

### Required

- `id` Id of the vehicle from Wayke
- `ecomSdkConfig.api.address` Should be one of the following urls below:

| Environment | Url                       |
| ----------- | ------------------------- |
| Test        | https://ecom.wayketech.se |
| Production  | https://ecom.wayke.se     |

### Optional

- `rootId` Choose the element, id, that WakeEcomWeb should append to, by default it will be appended to the body.
- `marketCode` Used to specify which market to operate in (`'SE'` or `'NO'`), defaults to `'SE'` if unspecified.
- `vehicle` Used to override specific vehicle data properties provided from Wayke.
- `ecomSdkConfig.bankIdThumbprint` By default Wayke's BankId certificate is used to verify customer identity. There is an optional configuration property `bankIdThumbprint` which allows for dealers to use their own BankId certificate. If the certificate's thumbprint is set that certificate will be used instead, given that it is correctly setup in the Dealer back-office.
- `logo` Logo to be displayed in the header of the modal.
- `logoX2` Logo to be displayed in the header with higher resolution of the modal.
- `onEvent` Attack function to listen for callback. Callback will be called with 3 parameters

### onEvent argsuments

| Parameter | Value     | Optional |
| --------- | --------- | -------- |
| view      | EcomView  | false    |
| event     | EcomEvent | false    |
| step      | EcomStep  | true     |
| data      | any       | true     |

Above types are located in `src/Utils/ecomEvent.ts`

Events that carry `data`:

| Event | data |
| ----- | ---- |
| `CONFIRMATION_CREATE_ORDER_SUCCEEDED` | `{ orderId }`: the number of the created order, the same as the order number shown to the customer |
| `ACCESSORY_EXPOSURE`, `ACCESSORY_INFORMATION_OPEN`, `ACCESSORY_INFORMATION_CLOSE`, `ACCESSORY_INFORMATION_GALLERY_IMAGE_PAGING` | `{ id, label }` of the accessory |

## CSS specificity

⚠️ **We can guarantee to not overwrite any of the host site _CSS_. But it is possible for the host site to overwrite the styling in _Wayke Ecom_. Read how to prevent such overwrites below.**

Everything the widget adds is namespaced so it cannot touch the host page, and scoped so the host page has a hard time touching it:

- Class names, custom properties (`--waykeecom-*`), keyframes and font families (`Wayke Ecom Plus Jakarta Sans`, `Wayke Ecom Geist`) are all prefixed.
- Custom properties are set on the root element (`.waykeecom-root`), never on `:root`.
- Every rule is nested under `.waykeecom-root`, so components have a specificity of two classes. Element resets are `.waykeecom-root <element>` and beat any element selector of the host.
- Inherited text styles (colour, line height, letter spacing, text transform, alignment) are reset on every element, so `div { line-height: 3 }` or `span { color: teal }` on the host has no effect.
- Sizes are in `px`, so a host that changes the root font size (`html { font-size: 10px }`) does not scale the widget.

What can still get through: `!important` in the host's _CSS_, and selectors with more than two classes or an id that match our elements.

> Avoid `!important` and broad selectors (`div`, `a`, `span`) in your website's _CSS_. If you see strange styling in the _Wayke Ecom_ widget, that is most likely the cause.

## Custom CSS

If you want to custommize any _CSS_ we recommend you to include a separate _CSS_ with your styling using our selectors namespaced for higher specificity. I.e., `.your-company-name .waykeecom-root .waykeecom-[COMPONENT_NAME] { };`.

The easiest way to add a namespace is to wrap the mounting element (`#wayke-ecom`) with a div having this namespace set following the example below.

```html
<div class="your-company-name">
  <div id="wayke-ecom"></div>
</div>
```

> **Important:** We can not guarantee our class names will stay the same or behave the same as they do at a specific time. Please understand that you may have to change the _CSS_ continuously if you decide to add custom styling.

### Custom colors

The colors are _CSS_ custom properties. Set your own in a stylesheet that is loaded **after** the one from _Wayke Ecom_, with the mounting element wrapped as above:

```css
.your-company-name .waykeecom-root {
  --waykeecom-color-fill-brand: #ff5a1c;
  --waykeecom-color-fill-brand-hover: #e04a10;
  --waykeecom-color-link: #ff5a1c;
  --waykeecom-color-link-hover: #e04a10;
}
```

The hover colors have their own names, so set them together with the main color.

**The names changed in 2.2.0.** The old ones, with two hyphens after `waykeecom`, no longer have any effect. The design is also new, so a color is not used in exactly the same places as before:

| Before 2.2.0 | From 2.2.0 | Used for |
| --- | --- | --- |
| `--waykeecom--color-action-main` | `--waykeecom-color-fill-brand` | The main button of each step |
| | `--waykeecom-color-fill-brand-hover` | The main button on hover |
| `--waykeecom--color-action-alt` | `--waykeecom-color-fill-brand-secondary` | The light button |
| | `--waykeecom-color-fill-brand-secondary-hover` | The light button on hover |
| | `--waykeecom-color-text-on-fill-brand-secondary` | The text on the light button |
| `--waykeecom--color-primary-main` | `--waykeecom-color-fill` | Sliders, selected options, step numbers and other buttons |
| | `--waykeecom-color-fill-hover` | Other buttons on hover |
| `--waykeecom--color-primary-alt` | `--waykeecom-color-surface-tertiary` | Light panels |
| `--waykeecom--color-link-main` | `--waykeecom-color-link` | Links |
| | `--waykeecom-color-link-hover` | Links on hover |

## Headings

To prevent multiple `h1` on your website, _Wayke Ecom_ does not include a `h1` as root heading level. Instead the headings starts from h2.
