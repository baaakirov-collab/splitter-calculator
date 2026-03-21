// const tip5 = document.querySelector(`#tip-5`);
// tip5.addEventListener(`click`, function () {
//   const bill = document.querySelector(`#bill`).value;
//   const people = document.querySelector(`#people`).value;
//   const billValue = Number(bill);
//   const peopleValue = Number(people);
//   const tip = 0.05;
//   const tipAmount = (billValue * tip) / peopleValue;
//   document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
//   const totalAmount = (billValue + billValue * tip) / peopleValue;
//   .querySelector(`#total-person`).textContent = totalAmount.toFixed(2);
//   if (peopleValue === 0) return;document
// });

// const tip10 = document.querySelector(`#tip-10`);
// tip10.addEventListener(`click`, function () {
//   const bill = document.querySelector(`#bill`).value;
//   const people = document.querySelector(`#people`).value;
//   const billValue = Number(bill);
//   const peopleValue = Number(people);
//   const tip = 0.10;
//   const tipAmount = (billValue * tip) / peopleValue;
//   document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
//   const totalAmount = (billValue + billValue * tip) / peopleValue;
//   document.querySelector(`#total-person`).textContent = totalAmount.toFixed(2);
//   if (peopleValue === 0) return;
// });

// const tip15 = document.querySelector(`#tip-15`);
// tip15.addEventListener(`click`, function () {
//   const bill = document.querySelector(`#bill`).value;
//   const people = document.querySelector(`#people`).value;
//   const billValue = Number(bill);
//   const peopleValue = Number(people);
//   const tip = 0.15;
//   const tipAmount = (billValue * tip) / peopleValue;
//   document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
//   const totalAmount = (billValue + billValue * tip) / peopleValue;
//   document.querySelector(`#total-person`).textContent = totalAmount.toFixed(2);
//   if (peopleValue === 0) return;
// });

// const tip25 = document.querySelector(`#tip-25`);
// tip25.addEventListener(`click`, function () {
//   const bill = document.querySelector(`#bill`).value;
//   const people = document.querySelector(`#people`).value;
//   const billValue = Number(bill);
//   const peopleValue = Number(people);
//   const tip = 0.25;
//   const tipAmount = (billValue * tip) / peopleValue;
//   document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
//   const totalAmount = (billValue + billValue * tip) / peopleValue;
//   document.querySelector(`#total-person`).textContent = totalAmount.toFixed(2);
//   if (peopleValue === 0) return;
// });

// const tip50 = document.querySelector(`#tip-50`);
// tip50.addEventListener(`click`, function () {
//   const bill = document.querySelector(`#bill`).value;
//   const people = document.querySelector(`#people`).value;
//   const billValue = Number(bill);
//   const peopleValue = Number(people);
//   const tip = 0.50;
//   const tipAmount = (billValue * tip) / peopleValue;
//   document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
//   const totalAmount = (billValue + billValue * tip) / peopleValue;
//   document.querySelector(`#total-person`).textContent = totalAmount.toFixed(2);
//   if (peopleValue === 0) return;
// });


// const customTip = document.querySelector(`#tip-custom`);
// customTip.addEventListener(`click`, function () {
//   const bill = document.querySelector(`#bill`).value;
//   const people = document.querySelector(`#people`).value;
//   const billValue = Number(bill);
//   const peopleValue = Number(people);
//   const tip = document.querySelector(`#tip-custom`).value / 100;
//   const tipAmount = (billValue * tip) / peopleValue;
//   document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
//   const totalAmount = (billValue + billValue * tip) / peopleValue;
//   document.querySelector(`#total-person`).textContent = totalAmount.toFixed(2);
//   if (peopleValue === 0) return;

// -------------------------------------------------------------------------------------------------------------------

//   customTip.addEventListener('input', function() {
//   let value = Number(customTip.value);
//   if (value > 100) {
//     customTip.value = 100;
//   } else if (value < 0) {
//     customTip.value = 0;
//   }
// });
// });

// -------------------------------------------------------------------------------------------------------------------



function calculate(tipPercent) {
  const bill = document.querySelector(`#bill`).value;
  const people = document.querySelector(`#people`).value;
  const billValue = Number(bill);
  const peopleValue = Number(people);
  const tip = tipPercent / 100;
  const tipAmount = (billValue * tip) / peopleValue;
  const total = (billValue + billValue * tip) / peopleValue;
  if (!bill || !people) return;
  document.querySelector(`#tip-amount`).textContent = tipAmount.toFixed(2);
  document.querySelector(`#total-person`).textContent = total.toFixed(2);
}

const tip5 = document.querySelector(`#tip-5`);
tip5.addEventListener(`click`, function () {
  calculate(5);
});
const tip10 = document.querySelector(`#tip-10`);
tip10.addEventListener(`click`, function () {
  calculate(10);
});
const tip15 = document.querySelector(`#tip-15`);
tip15.addEventListener(`click`, function () {
  calculate(15);
});
const tip25 = document.querySelector(`#tip-25`);
tip25.addEventListener(`click`, function () {
  calculate(25);
});
const tip50 = document.querySelector(`#tip-50`);
tip50.addEventListener(`click`, function () {
  calculate(50);
});

const customTip = document.querySelector(`#tip-custom`);
customTip.addEventListener(`input`, function () {
  let value = Number(customTip.value);
  if (value > 100) {
    customTip.value = 100;
  } else if (value < 0) {
    customTip.value = 0;
  }
  calculate(Number(customTip.value));
    tipRadios.forEach(radio => {
    radio.checked = false;
  });
});

const tipRadios = document.querySelectorAll('.splitter input[type="radio"]');
const resetBtn = document.querySelector(`#reset-btn`);
resetBtn.addEventListener(`click`, function () {
  document.querySelector(`#bill`).value = ``;
  document.querySelector(`#tip-custom`).value = ``;
  document.querySelector(`#people`).value = ``;
  document.querySelector(`#tip-amount`).textContent = `0.00`;
  document.querySelector(`#total-person`).textContent = `0.00`;
});