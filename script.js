const form = document.querySelector('#bmi-form');
const height = document.querySelector('#height');
const weight = document.querySelector('#weight');
const result = document.querySelector('#result');
const error = document.querySelector('#error');
const bmiValue = document.querySelector('#bmi-value');
const status = document.querySelector('#status');
const marker = document.querySelector('#marker');

const getStatus = (bmi) => {
  if (bmi < 18.5) return ['低体重（やせ）', '#397eae'];
  if (bmi < 25) return ['普通体重', '#267b69'];
  if (bmi < 30) return ['肥満（1度）', '#b27613'];
  if (bmi < 35) return ['肥満（2度）', '#b95741'];
  if (bmi < 40) return ['肥満（3度）', '#a8443a'];
  return ['肥満（4度）', '#8d3030'];
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const heightCm = Number(height.value);
  const weightKg = Number(weight.value);

  if (!heightCm || !weightKg || heightCm < 50 || heightCm > 300 || weightKg < 10 || weightKg > 500) {
    error.textContent = '身長（50〜300cm）と体重（10〜500kg）を正しく入力してください。';
    result.hidden = true;
    return;
  }

  error.textContent = '';
  const bmi = weightKg / Math.pow(heightCm / 100, 2);
  const [label, color] = getStatus(bmi);
  bmiValue.textContent = bmi.toFixed(1);
  bmiValue.style.color = color;
  status.textContent = label;
  status.style.color = color;
  marker.style.left = `${Math.max(0, Math.min(100, (bmi / 40) * 100))}%`;
  result.hidden = false;
});
