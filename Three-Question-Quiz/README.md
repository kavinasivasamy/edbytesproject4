# Three-Question Quiz — EdBytes Milestone 4

A clean, responsive, three-question interactive quiz application built for the **EdBytes Full Stack Development Internship (Milestone 4 — Resubmission Revision)** using pure HTML5, CSS3, and Vanilla JavaScript.

> **Note:** Because the workspace folder was empty when this project was built (no starter files were present), `script.js` includes a standard 3-question web development array. If you have the original EdBytes starter question array, you can replace the objects inside `questions` in `script.js` while keeping the `question`, `options`, and `correctIndex` structure.

## Features Implemented

- **One Question at a Time:** Displays only the current question along with a progress indicator (`Question X of 3`), progress bar, and live score tracker (`Score: X/3`).
- **Dynamic Answer Buttons:** Answer choice buttons (`A`–`D`) are created dynamically via DOM manipulation for each question.
- **Immediate Feedback:**
  - Displays **`Correct!`** in green when the selected answer is right.
  - Displays **`Incorrect! The correct answer is: <answer>`** in red when the selected answer is wrong, while highlighting the correct option in green.
- **Single-Selection Lock:** Once an answer is clicked, all buttons for that question are disabled **and** guarded by the `questionAnswered` flag so clicking multiple times cannot change the answer or increase the score.
- **Accurate Scoring:** Each question is counted strictly once toward the final score out of `3`.
- **Final Results Screen:** Shows the final score (`X/3`), a contextual message, and a **Restart Quiz** button to replay from Question 1.
- **Responsive Purple-Themed UI:** White card layout with modern purple accents, accessible focus states, `aria-live` announcements, and mobile-friendly sizing.
- **Zero External Dependencies:** No frameworks, external APIs, external font requests, or API keys.

## Technologies Used

- **HTML5** (semantic markup and accessible attributes)
- **CSS3** (CSS variables, Flexbox, gradients, transitions, responsive media queries)
- **Vanilla JavaScript (ES6+)** (DOM manipulation, event listeners, conditional logic, state management)

## Folder Structure

```text
Three-Question-Quiz/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Verification & Testing

### Automated Checks Executed

The following checks were run via Python against `Three-Question-Quiz/`:

- `index.html` links `style.css` and `script.js` cleanly — **PASS**
- All 13 DOM element IDs referenced in `script.js` exist in `index.html` — **PASS**
- All required CSS state classes (`.answer-btn`, `.option-label`, `.correct`, `.incorrect`, `.muted`, `.hidden`, `.feedback-box`) exist in `style.css` — **PASS**
- Balanced brackets, braces, and parentheses in `script.js` and `style.css` — **PASS**
- Question array contains 3 questions with valid `correctIndex` values (`[1, 2, 3]`) — **PASS**
- Zero external frameworks, APIs, or external URLs — **PASS**
- Single-selection guard (`if (questionAnswered)`) and button disabling (`btn.disabled = true`) present — **PASS**
- Local HTTP server served `index.html`, `style.css`, and `script.js` with `HTTP 200` — **PASS**

### Browser Test Scenarios (Run Before Final Submission)

Since Node.js and a live browser runtime were not executed inside the sandbox, please perform both quick browser runs locally or on your deployed URL and confirm zero console errors in DevTools (`F12`):

- **TEST 1 – All Correct (Expected: `3/3`):**
  1. Q1: Select **B (`<link>`)** → shows `Correct!`, score becomes `1/3`. Click again to confirm score stays `1/3`.
  2. Q2: Select **C (`padding`)** → shows `Correct!`, score becomes `2/3`.
  3. Q3: Select **D (`document.querySelector()`)** → shows `Correct!`, score becomes `3/3`.
  4. Click **View Final Score** → displays **`3/3`**.

- **TEST 2 – Mixed Answers (Expected: `1/3`):**
  1. Click **Restart Quiz** (resets to Question 1 of 3, Score `0/3`).
  2. Q1: Select **B (`<link>`)** → `Correct!` (`1/3`).
  3. Q2: Select **A (`margin`)** → `Incorrect! The correct answer is: padding` (`1/3`).
  4. Q3: Select **B (`document.querySelectorAll()`)** → `Incorrect! The correct answer is: document.querySelector()` (`1/3`).
  5. Click **View Final Score** → displays **`1/3`**.

## Running Locally

1. Open `Three-Question-Quiz/index.html` directly in any web browser, **or**
2. Serve it locally with Python:
   ```bash
   cd Three-Question-Quiz
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

## Deployment Instructions (Public Link, No Login Required)

### Option 1: Netlify (Drag & Drop)
1. Go to [Netlify Drop](https://app.netlify.com/drop) and sign in.
2. Drag and drop the **`Three-Question-Quiz`** folder (the folder that directly contains `index.html`, `style.css`, and `script.js`).
3. Wait a few seconds for deployment to finish.
4. Open the generated `https://...netlify.app` URL in an **incognito/private window** to confirm it loads publicly without requiring login.

### Option 2: GitHub Pages
1. Push the contents of `Three-Question-Quiz/` (so `index.html` is at the repository root) to a **public** GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
4. Wait 1–2 minutes for the live URL (`https://<username>.github.io/<repo-name>/`) and test it in an **incognito/private window**.

> **Tip for Resubmission:** To avoid another *"Invalid or inaccessible link"* review, make sure your GitHub repository is set to **Public** and test both your live app URL and GitHub source URL in a logged-out incognito window before submitting.
