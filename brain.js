let age;

document.getElementById("ageForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const enteredAge = Number(document.getElementById("age").value);
  if (enteredAge < 1 || enteredAge > 120 || !Number.isInteger(enteredAge)) {
    console.log("Idade inválida!");
    return;
  }
  age = enteredAge;
  console.log("Age: " + age);
});