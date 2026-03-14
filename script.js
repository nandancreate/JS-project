const MaturityAmount = function calculateMaturityAmount() {
  const Principle = parseFloat(
    document.getElementById("Principle-Amount").value.trim(),
  );
  const Interest = parseFloat(document.getElementById("Interest").value.trim());
  const Rate = parseFloat(document.getElementById("Rate").value.trim());
  if (isNaN(Principle) || isNaN(Interest) || isNaN(Rate)) {
    document.getElementById("result").innerHTML = "Enter valid values";
    return;
  }

  const maturityAmount = Principle + (Principle * Interest * Rate) / 100;
  document.getElementById("result").innerHTML =
    `MaturityAmount:${maturityAmount.toFixed(2)}`;
};

// Fd calculation on clicking on calculate btn

// document
//   .getElementById("calculateBtn")
//   .addEventListener("click", MaturityAmount);


  // live calculation with clicking on calculate btn
document
  .getElementById("Principle-Amount")
  .addEventListener("input", MaturityAmount);

document.getElementById("Interest").addEventListener("input", MaturityAmount);

document.getElementById("Rate").addEventListener("input", MaturityAmount);


//enter key 


document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    document.getElementById("calculateBtn").click();
  }
});
