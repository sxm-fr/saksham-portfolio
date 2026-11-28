# React Bits Setup

This project is configured with [React Bits](https://reactbits.dev) via `jsrepo` and `vite`.

## Folder Structure

```
React/
├── react.jsx              # Main React entry point
├── components/            # React Bits components (installed here)
│   ├── ShinyText.jsx
│   └── ShinyText.css
└── README.md              # Instructions & reference
```

## Adding New Components from React Bits

You can add any component directly from [reactbits.dev](https://reactbits.dev) using the configured `npm run reactbits` script:

```bash
# Add a component using JavaScript + Plain CSS
npm run reactbits <ComponentName>-JS-CSS

# Examples:
npm run reactbits SplitText-JS-CSS
npm run reactbits DecryptedText-JS-CSS
npm run reactbits TrueFocus-JS-CSS
npm run reactbits BlurText-JS-CSS
npm run reactbits Magnet-JS-CSS
```

All downloaded components and their CSS files will automatically be placed into `React/components/`.

## Listing Available Components

To browse all components available in the React Bits registry:

```bash
npm run reactbits:list
```

## Running the Dev Server

To develop React components with Hot Module Reloading (HMR):

```bash
npm run dev
```
