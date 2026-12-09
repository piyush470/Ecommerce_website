# E-Commerce React Project — Revision & Rebuild Notes

Easy, short notes from scratch to the current state so you can revise and rebuild this project anytime.

---

## Project Overview (What We Have Built So Far)
- **Tech Stack:** React (Vite) + Tailwind CSS v4
- **Current Feature:** A responsive Hero **Image Carousel** on the Home screen with:
  - Left / Right navigation arrow icons
  - Auto-scroll every 3 seconds (`useEffect` + `useRef` + `setInterval`)
  - Clickable dot indicators (`map()`) that highlight the active slide

---

## Step-by-Step Build Guide

### Step 1: Create the React Project (Vite)
**What we did:** Created a new React project using Vite and installed dependencies.

**How to do it:**
```bash
npm create vite@latest E-commerce
cd E-commerce
npm install
npm run dev
```

**Common problem & fix:**
- **Old boilerplate clutter:** Remove unused starter code from `src/App.jsx` and keep `src/main.jsx` clean rendering `<App />`.

---

### Step 2: Set Up Tailwind CSS (v4 with Vite)
**What we did:** Installed Tailwind CSS and connected it to Vite so utility classes (`w-screen`, `bg-white`, `flex`, etc.) work.

**How to do it (from Tailwind docs for Vite):**
1. Install Tailwind packages:
   ```bash
   npm install tailwindcss @tailwindcss/vite
   ```
2. Add the plugin in `vite.config.js`:
   ```js
   import react from '@vitejs/plugin-react';
   import { defineConfig } from 'vite';
   import tailwindcss from '@tailwindcss/vite';

   export default defineConfig({
     plugins: [react(), tailwindcss()],
   });
   ```
3. Add Tailwind import at the top of `src/index.css`:
   ```css
   @import "tailwindcss";
   ```
4. Import `./index.css` in `src/main.jsx` (or `src/App.jsx`).

**Common problems & how to handle them:**
- **Tailwind classes not working?**
  1. Check `vite.config.js` has `tailwindcss()` inside `plugins`.
  2. Check `src/index.css` has `@import "tailwindcss";`.
  3. Restart `npm run dev` after changing `vite.config.js`.

---

### Step 3: Create Project Folders (`Components`, `Screens`, `Assets`, `Icons`)
**What we did:** Organized `src/` into clean folders based on what each file does.

```text
src/
├── Assets/        -> Images (Image1.webp, Image2.webp, ...)
├── Components/    -> Reusable UI blocks (Carousel.jsx)
├── Icons/         -> Custom SVG icon components (ChevronLeft.jsx, ChevronRight.jsx)
├── Screens/       -> Full pages (Home.jsx)
├── App.jsx        -> Main app component that renders Screens
├── index.css      -> Tailwind CSS import
└── main.jsx       -> Entry point
```

**How we connected them:**
- Created `src/Screens/Home.jsx` -> imported `Carousel` from `../Components/Carousel`.
- In `src/App.jsx` -> imported `Home` from `./Screens/Home` and rendered `<Home />`.

**Common problems & how to handle them:**
- **Import path errors (`Module not found`):**
  - `./` means current folder (`src/App.jsx` -> `./Screens/Home`).
  - `../` means go one folder up (`src/Screens/Home.jsx` -> `../Components/Carousel`).
- **Case sensitivity:** Always match exact folder/file capitalization (`Components` vs `components`), otherwise builds fail on Linux/hosting servers.

---

### Step 4: Add Images in `src/Assets`
**What we did:** Downloaded banner images (`Image1.webp` to `Image5.webp`) into `src/Assets/` and used them in `Carousel.jsx`.

**How we did it:**
```jsx
import Image1 from "../Assets/Image1.webp";
import Image2 from "../Assets/Image2.webp";
import Image3 from "../Assets/Image3.webp";
import Image4 from "../Assets/Image4.webp";

let imagesArray = [Image1, Image2, Image3, Image4];
```

**Why import images instead of writing `"../Assets/Image1.webp"` directly in `src`?**
- When you `import` images, Vite bundles and optimizes their paths automatically so they work in both development and production builds.

---

### Step 5: Create Arrow Icons (`src/Icons`)
**What we did:** Created `ChevronLeft.jsx` and `ChevronRight.jsx` inside `src/Icons/` and used them inside `Carousel.jsx`.

**How we did it:**
- Each icon file returns an `<svg>` component and spreads `{...props}` so we can pass props/classes from outside if needed:
  ```jsx
  function ChevronLeft(props) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" height={24} width={24} {...props}>
        <path d="..." />
      </svg>
    );
  }
  export default ChevronLeft;
  ```
- Imported both in `Carousel.jsx` and placed them inside clickable `<div>` buttons:
  ```jsx
  <div onClick={handleLeftButton} className="absolute top-[50%] bg-white p-2 rounded-md">
    <ChevronLeft />
  </div>
  ```

**Common problems & how to handle them:**
- **JSX vs HTML warnings:** When pasting SVGs into React, convert attributes like `class` -> `className` and `stroke-width` -> `strokeWidth`.

---

### Step 6: Build the Carousel Layout & Slide State (`Carousel.jsx`)
**What we did:** Styled the carousel with Tailwind CSS and used `useState` to track which image is showing.

**Approach (How it works):**
1. **Track current slide:**
   ```jsx
   const [index, setIndex] = useState(0);
   ```
   Show the active image using `src={imagesArray[index]}`.
2. **Overlay arrows & dots over the image:**
   - Parent `<div>` gets `relative` (`w-screen h-[50vh] relative`).
   - Child arrows & indicator container get `absolute` (`top-[50%]`, `right-0`, `bottom-[5%]`) so they float on top of the image.
3. **Next / Previous button logic (wrapping around):**
   - **Right button:** If `preIndex == imagesArray.length - 1` (last image), go back to `0`; otherwise `preIndex + 1`.
   - **Left button:** If `preIndex == 0` (first image), jump to `imagesArray.length - 1`; otherwise `preIndex - 1`.

**Common problems & how to handle them:**
- **Why use `setIndex((preIndex) => ...)` instead of `setIndex(index + 1)`?**
  - The callback form `(preIndex) => ...` always gives React's **latest** state value. This prevents bugs when multiple updates happen or when called inside `setInterval`.
- **Image looks stretched?**
  - Add `object-cover` to the `<img>` className (`h-full w-full object-cover`) so the image crops nicely instead of stretching.

---

### Step 7: Add Auto-Scroll (`useEffect`, `useRef`, `setInterval`)
**What we did:** Made the carousel automatically switch to the next image every 3 seconds (`3000ms`), and reset the timer whenever the user clicks a button or dot.

**How we did it:**
1. Store the interval ID in a `useRef` (not a regular variable):
   ```jsx
   const timerId = useRef(null);
   ```
   - **Why `useRef`?** A normal `let timerId` resets on every re-render. `useRef` keeps its value across renders without causing extra re-renders.
2. Write `startInterval()` to clear any existing timer first, then start a new 3-second interval:
   ```jsx
   function startInterval() {
     if (timerId.current) {
       clearInterval(timerId.current);
     }
     timerId.current = setInterval(function () {
       setIndex((preIndex) =>
         preIndex == imagesArray.length - 1 ? 0 : preIndex + 1
       );
     }, 3000);
   }
   ```
3. Start auto-scroll once when the component loads using `useEffect`:
   ```jsx
   useEffect(() => {
     startInterval();
   }, []);
   ```
4. Call `startInterval()` inside `handleRightButton`, `handleLeftButton`, and `handleIndicatorButton` so the 3-second countdown restarts after a manual click.

**Common problems & how to handle them:**
- **Multiple timers running / slides jumping fast:**
  - Happens if you start a new `setInterval` without calling `clearInterval(timerId.current)` first. Always clear the old timer before creating a new one!
- **Auto-scroll stops at slide 2 (Stale State Bug):**
  - Happens if you write `setIndex(index + 1)` inside `setInterval`, because `setInterval` remembers the initial `index = 0`. Fix: always use `setIndex((preIndex) => ...)`.
- **Timer keeps running if component leaves screen (Memory Leak):**
  - Return a cleanup function from `useEffect`:
    ```jsx
    useEffect(() => {
      startInterval();
      return () => clearInterval(timerId.current);
    }, []);
    ```

---

### Step 8: Add Carousel Dot Indicators (`.map()`)
**What we did:** Created clickable dots at the bottom of the carousel showing how many slides exist and which slide is active.

**How we did it:**
```jsx
{imagesArray.map(function (image, idx) {
  const notSelected = "h-3 w-3 border-[0.5px] border-white m-1 rounded-2xl";
  const selected = "h-3 w-3 border-[0.5px] border-white m-1 rounded-2xl bg-white";

  return (
    <div
      key={idx}
      onClick={() => handleIndicatorButton(idx)}
      className={index == idx ? selected : notSelected}
    ></div>
  );
})}
```
- `handleIndicatorButton(idx)` sets `index` to `idx` and calls `startInterval()` to reset the auto-scroll timer.
- Ternary `index == idx ? selected : notSelected` highlights the active dot with `bg-white`.

**Common problems & how to handle them:**
- **React warning: `Each child in a list should have a unique "key" prop`:**
  - Always add `key={idx}` on the outer element returned inside `.map()`.
- **Dots look slightly off-center with `right-[50%]`:**
  - Use `left-1/2 -translate-x-1/2` on the dots container to center it cleanly horizontally.
- **Buttons/dots don't show hand cursor on hover:**
  - Add `cursor-pointer` to the arrow buttons and dot classes.

---

## Quick Revision Cheat Sheet

| Concept | Used For | File |
| :--- | :--- | :--- |
| `useState(0)` | Storing active slide `index` | `src/Components/Carousel.jsx` |
| `useRef(null)` | Keeping `timerId` across re-renders | `src/Components/Carousel.jsx` |
| `useEffect(..., [])` | Starting auto-scroll on component mount | `src/Components/Carousel.jsx` |
| `clearInterval` + `setInterval` | Resetting 3s timer on manual click | `src/Components/Carousel.jsx` |
| `.map()` + ternary class | Rendering & highlighting slide dots | `src/Components/Carousel.jsx` |
| `relative` + `absolute` | Placing arrows/dots over the image | `src/Components/Carousel.jsx` |
| SVG + `{...props}` | Reusable left/right arrow icons | `src/Icons/ChevronLeft.jsx`, `ChevronRight.jsx` |

---

## Daily Progress Log (Update As You Build)
- **Day 1:** Project setup (Vite + Tailwind CSS v4), folder structure (`Components`, `Screens`, `Assets`, `Icons`), `Home.jsx`, `Carousel.jsx` with arrows, auto-scroll, and indicator dots.
- **Day 2:** *(Add your next feature here — e.g., Navbar, Product Cards, Routing, Cart...)*
