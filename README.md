# Connected Tabs UI Upgrade

A responsive HTML/CSS/JavaScript reconstruction of the **CONNECTED TABS UI UPGRADE** shown in the supplied 10.53-second video.

## Video UI recreated

### Basic Connected Tabs
- Three tabs: Overview, Details, Activity
- Orange active tab with icon
- White content card
- Context-specific title, icon and description for each tab
- Initial active tab: Details

### Premium Connected Tabs
- Three connected tabs with green gradient navigation
- White active tab surface with connected rounded/curved edges
- Gooey-style indicator using an SVG filter and CSS shapes
- Mint icon tile and dark-green heading
- Animated active indicator movement
- Context-specific content for Overview, Details and Activity
- Initial active tab: Details

## Interactions
- Both tab sets work independently.
- Clicking any tab updates its corresponding content panel.
- Premium active indicator slides to the selected tab.
- Keyboard navigation: Left/Right arrows, Home and End.
- Accessible tab roles, `aria-selected`, `aria-controls` and tab panels.
- Responsive mobile and desktop sizing.
- Reduced-motion preference supported.

## Run locally
No dependencies or build process required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
connected-tabs-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video clearly shows the title, Basic/Premium connected tabs, Overview/Details/Activity labels and descriptions, HTML elements such as `.premium-tabs`, `.premium-tab-nav`, `.premium-indicator`, `.indicator-shape`, `.indicator-blob`, and CSS gradient/shape styling. The visible JavaScript removes active classes, adds the active class and translates the indicator according to the selected index. Those patterns are followed here. The source panels are too small to reliably read every original line, so this is a complete runnable reconstruction, not a byte-for-byte extraction.
