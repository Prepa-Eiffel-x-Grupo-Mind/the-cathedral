let dateVerifierForm;
let daySelect;
let monthSelect;
let yearSelect;
let today;

function onLoad() {
  today = new Date();
  dateVerifierForm = document.querySelector("#date-verifier");
  addNumbersToSelectors();
}

function addNumbersToSelectors() {
  today = new Date();

  daySelect = document.querySelector("#date-verifier > #day");
  monthSelect = document.querySelector("#date-verifier > #month");
  yearSelect = document.querySelector("#date-verifier > #year");

  for (let i = 0; i <= 100; i++) {
    const option = document.createElement("option");

    option.innerHTML = `${i}`;
    daySelect.append(option);
  }
}

function dateVerifierSubmitHandler() {}
