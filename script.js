const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const height = Number(document.querySelector("#height").value);
  const weight = Number(document.querySelector("#weight").value);

  if (height <= 0 || isNaN(height)) {
    console.log("Enter a Valid number");
  } else if (weight <= 0 || isNaN(weight)) {
    console.log("Enter a valid weight");
  } else {
    const bmi = weight / (height / 100) ** 2;
    const new_bmi = bmi.toFixed(2);

    const result = document.querySelector("#results");

    if (bmi < 18.6) {
      result.textContent = `${new_bmi} - Underweight`;
    } else if (bmi <= 24.9) {
      result.textContent = `${new_bmi} - Normal Range`;
    } else {
      result.textContent = `${new_bmi} - Overweight`;
    }
  }
});
