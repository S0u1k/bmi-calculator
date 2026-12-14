<div align="center">

# ⚖️ BMI Calculator

**A clean, responsive Body Mass Index (BMI) calculator built with HTML, CSS, and vanilla JavaScript.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://s0u1k.github.io/bmi-calculator/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](./script.js)

### 🚀 [Launch Live BMI Calculator →](https://s0u1k.github.io/bmi-calculator/)

<br />

<img src="./assets/preview.png" alt="BMI Calculator Live Preview" width="680" />

</div>

---

## ✨ Features

- **Instant Metric Calculation:** Accepts height in centimeters (`cm`) and weight in kilograms (`kg`), including decimal inputs via `inputmode="decimal"`.
- **Smart Input Validation:** Detects empty, non-numeric, zero, or negative inputs and displays clear validation messages.
- **Color-Coded Category Feedback:** Highlights your calculated BMI and classification in real time (`Underweight`, `Normal Range`, or `Overweight`).
- **Accessible Live Updates:** Uses `aria-live="polite"` regions so screen readers announce updated BMI results automatically.
- **Responsive Design:** Adapts cleanly across desktop and mobile viewports.

## 📊 BMI Formula & Weight Guide

$$\text{BMI} = \frac{\text{Weight (kg)}}{\left(\frac{\text{Height (cm)}}{100}\right)^2}$$

| Category | BMI Range | Indicator Color |
| :--- | :--- | :--- |
| **Underweight** | Less than `18.6` | 🟠 Orange (`#e65100`) |
| **Normal Range** | `18.6` – `24.9` | 🟢 Green (`#1b5e20`) |
| **Overweight** | Greater than `24.9` | 🔴 Red (`#c62828`) |

## 📁 Project Structure

```text
bmi-calculator/
├── assets/
│   └── preview.png        # Live app screenshot
├── index.html             # Form inputs, results container & weight guide
├── style.css              # Responsive layout & button hover transitions
├── script.js              # Input validation, BMI math & category styling
├── .gitignore
└── README.md
```

## 💻 Run Locally

```bash
git clone https://github.com/S0u1k/bmi-calculator.git
cd bmi-calculator
```

Then open [`index.html`](./index.html) directly in your browser, or try the **[Live Demo](https://s0u1k.github.io/bmi-calculator/)**.

---

<div align="center">
  Built by <a href="https://github.com/S0u1k"><strong>S0u1k</strong></a>
</div>
