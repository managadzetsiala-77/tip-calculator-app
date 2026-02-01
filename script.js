const bill = document.querySelector("#bill");
const people = document.querySelector("#people");
const tipBtn = document.querySelectorAll(".tip");
// const customBtn = document.querySelector(".custom");
const tipAmount = document.querySelector("#tipAmount");
const tipTotal = document.querySelector("#tipTotal") 
const reset = document.querySelector("#reset");
const error = document.querySelector("#error")
console.log(error);

let tipProcent = 0;
 
tipBtn.forEach(function (button) {
    button.addEventListener("click", function () {
        tipProcent = Number(button.textContent.replace("%", ""));

        calculate();
      });
    });
    bill.addEventListener("input", calculate);
    people.addEventListener("input", calculate);

function calculate() {
    const bills = Number(bill.value);
    const peoples = Number(people.value);
    if (bills === 0 || peoples === 0 || tipProcent === 0) {
        tipAmount.textContent = "0.00";
        tipTotal.textContent = "0.00";
        return;
      }
      const tipsTotal = bills * tipProcent / 100;
      const tipPerPerson = tipsTotal / peoples;
      const totalPerPerson = (bills + tipsTotal) / peoples;
      tipAmount.textContent = tipPerPerson.toFixed(2);
      tipTotal.textContent = totalPerPerson.toFixed(2);
      error.classList.add("hidden");
      people.classList.remove("error");
      reset.classList.remove("reset-error");
      reset.classList.add("reset-ok");
    }

    reset.addEventListener("click", function () {
        const peoples = Number(people.value);
        if (peoples === 0) {
            error.classList.remove("hidden");
            people.classList.add("error");
        
            reset.classList.remove("reset-ok");
            reset.classList.add("reset-error");
            return;
          }
          bill.value = "";
          people.value = "";
          tipProcent = 0;
        
          tipAmount.textContent = "0.00";
          tipTotal.textContent = "0.00";
        
          error.classList.add("hidden");
          people.classList.remove("error");
        
          reset.classList.remove("reset-error");
          reset.classList.add("reset-ok");
        });