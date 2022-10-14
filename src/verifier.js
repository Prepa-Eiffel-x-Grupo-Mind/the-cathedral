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

  console.log(daySelect, monthSelect, yearSelect);
}

function dateVerifierSubmitHandler() {}
