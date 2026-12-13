# BMI Calculator

A simple, responsive Body Mass Index (BMI) calculator built with HTML, CSS, and vanilla JavaScript. Enter your height in centimeters and weight in kilograms to calculate your BMI and see which weight range you fall into.

## Features

- Calculates BMI from height (`cm`) and weight (`kg`) with support for decimal values
- Validates empty, non-numeric, zero, and negative inputs with clear error feedback
- Displays the calculated BMI along with the corresponding category:
  - **Underweight**: Less than `18.6`
  - **Normal Range**: `18.6` – `24.9`
  - **Overweight**: Greater than `24.9`
- Color-coded visual feedback and responsive layout for desktop and mobile screens

## Setup & Usage

1. Clone or download this repository.
2. Open `index.html` directly in any web browser (or serve the folder with a local static server).
3. Enter your height in centimeters and weight in kilograms, then click **Calculate**.

## Project Structure

- `index.html` — Page markup, form inputs, and BMI weight guide
- `style.css` — Layout, responsive styling, and button hover transitions
- `script.js` — Input validation, BMI calculation, and result rendering
