let dateVerifierForm;
let daySelect;
let monthSelect;
let yearSelect;
let today;

function onLoad() {
  today = new Date();
  dateVerifierForm = document.querySelector("#date-verifier");

  daySelect = document.querySelector("#date-verifier > #day");
  monthSelect = document.querySelector("#date-verifier > #month");
  yearSelect = document.querySelector("#date-verifier > #year");

  for (let index = 1; index <= 31; index++) {
    const option = document.createElement("option")

    option.innerHTML = index
    daySelect.append(option)    
  }

  for (let index = 1; index <= 12; index++) {
    const option = document.createElement("option")

    option.innerHTML = index
    monthSelect.append(option)    
  }

  for (let index = 1999; index <= 2022; index++) {
    const option = document.createElement("option")

    option.innerHTML = index
    yearSelect.append(option)    
  }

  console.log(daySelect, monthSelect, yearSelect);
}

function dateVerifierSubmitHandler() {
}