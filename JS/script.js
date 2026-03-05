function BMICalc() {
  let heightEl = document.querySelector("#height-cm");
  let weightEl = document.querySelector("#weight-kg");

  let height = parseFloat(heightEl.value) / 100;
  let weight = parseFloat(weightEl.value);

  let BMI = weight / (height * height);

  if (BMI < 18.5) {
    categoryEl = "Underweight";
  } else if (BMI >= 18.5 && BMI < 25) {
    categoryEl = "Normal weight";
  } else if (BMI >= 25 && BMI < 30) {
    categoryEl = "Overweight";
  } else {
    categoryEl = "Obese";
  }

  document.querySelector(".result").textContent =
  "Your BMI is " + BMI.toFixed(2);
  document.querySelector(".category").textContent =
  " " + categoryEl;

}
BMICalc();
