const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const rawHeight = document.querySelector('#height').value.trim();
  const rawWeight = document.querySelector('#weight').value.trim();
  const results = document.querySelector('#results');
  const calc = document.querySelector('#calc');

  const height = Number(rawHeight);
  const weight = Number(rawWeight);

  if (!rawHeight || Number.isNaN(height) || height <= 0) {
    results.style.color = '#c62828';
    results.textContent = 'Please enter a valid height in cm.';
    calc.textContent = '';
    return;
  }

  if (!rawWeight || Number.isNaN(weight) || weight <= 0) {
    results.style.color = '#c62828';
    results.textContent = 'Please enter a valid weight in kg.';
    calc.textContent = '';
    return;
  }

  const bmi = Number((weight / ((height * height) / 10000)).toFixed(2));
  results.textContent = `BMI: ${bmi.toFixed(2)}`;

  if (bmi < 18.6) {
    results.style.color = '#e65100';
    calc.textContent = '~ You are Underweight';
  } else if (bmi <= 24.9) {
    results.style.color = '#1b5e20';
    calc.textContent = '~ You are in the Normal Range';
  } else {
    results.style.color = '#c62828';
    calc.textContent = '~ You are Overweight';
  }
});
