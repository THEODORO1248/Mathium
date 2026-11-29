const addition = document.getElementById("addition");
const subtraction = document.getElementById("subtraction");
let learned = [];


addition.addEventListener("change", function() {
  if(addition.checked) {
    learned.push("addition");
    console.log("Addition checked");
  } else {
    removefromlearned("addition");
    console.log("Addition unchecked");
  }
  console.log(learned);
});
subtraction.addEventListener("change", function() {
  if (subtraction.checked) {
    learned.push("subtraction");
    console.log("Subtraction checked");
  } else {
    removefromlearned("subtraction");
    console.log("Subtraction unchecked")
  }
  console.log(learned);
});

function removefromlearned(item) {
  learned = learned.filter(x => x !== item);
}