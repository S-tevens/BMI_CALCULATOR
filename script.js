const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const results = document.querySelector("#results");

  if (height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = alert("Please give valid height");
    return;
  }

  if (weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = alert("Please give valid weight");
    return;
  }

  const bmi = (weight / height ** 2) * 10000;
  const bmiRound = bmi.toFixed(2);

  let category = "";
  if (bmi < 18.6) {
    category = "Under Weight";
  } else if (bmi >= 18.6 && bmi < 24.9) {
    category = "Normal";
  } else {
    category = "Over Weight";
  }

  results.innerHTML = `BMI: ${bmiRound} (${category})`;
});
