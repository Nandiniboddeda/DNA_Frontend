# consulting-section

A self-contained drop-in consulting landing page with **red → black** theme.  
One folder, one import.

---

## Integration (2 steps)

### Step 1 — Import the CSS once
In your project's root file (e.g. `src/main.jsx` or `src/index.css`):
```js
import './consulting-section/tokens.css'
```

### Step 2 — Use the component
```jsx
import ConsultingLanding from './consulting-section'

function App() {
  return (
    <>
      {/* your existing content */}
      <ConsultingLanding />
    </>
  )
}
```

---

## Folder structure
```
consulting-section/
├── index.jsx            ← single entry-point, import this
├── tokens.css           ← CSS variables + shared utilities
└── components/
    ├── Navbar.jsx        fixed top bar, mobile hamburger
    ├── Hero.jsx          full-screen dark hero, animated dot BG, social sidebar
    ├── About.jsx         dual images + +25yr badge, quote, CTA
    ├── ServiceCards.jsx  hover-lift cards — panel slides up, red tint
    ├── WhyChooseUs.jsx   dark left (animated counters) + red right (features)
    ├── CaseStudies.jsx   text left, image right with border accent
    ├── Team.jsx          3-column grid, circular photos
    ├── FAQ.jsx           accordion left, image right
    ├── Contact.jsx       red gradient left (person) + dark form right
    ├── Testimonials.jsx  card slider, prev/next + dot nav
    └── Footer.jsx        dark 3-column, newsletter, social
```

---

## Color palette
All colors come from CSS variables in `tokens.css`. To change the brand color:
```css
:root {
  --c-primary:      #e00;      /* main red */
  --c-primary-dark: #b00000;
  --c-grad:         linear-gradient(135deg, #ff0000 0%, #000000 100%);
}
```
Change these 3 variables and the entire page recolors automatically.

---

## Responsive breakpoints
| Breakpoint | Layout |
|---|---|
| 1200px+ | Full desktop |
| 900px   | 2-col sections collapse to 1-col |
| 768px   | Mobile nav, hero image hidden |
| 480px   | Single column everything |
