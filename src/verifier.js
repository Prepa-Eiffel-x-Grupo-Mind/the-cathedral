let dateVerifierForm;

function onLoad() {
  dateVerifierForm = document.querySelector("#date-verifier");
  addNumbersToSelectors();
}

function addConsecutiveNumbersToSelect(select, from, to) {
  for (let i = from; i <= to; i++) {
    const option = document.createElement("option");

    option.innerHTML = `${i}`;
    select.append(option);
  }
}

function addNumbersToSelectors() {
  const today = new Date();

  const daySelect = document.querySelector("#date-verifier > #day");
  const monthSelect = document.querySelector("#date-verifier > #month");
  const yearSelect = document.querySelector("#date-verifier > #year");

  addConsecutiveNumbersToSelect(daySelect, 1, 31);
  addConsecutiveNumbersToSelect(monthSelect, 1, 12);
  addConsecutiveNumbersToSelect(yearSelect, 1900, today.getFullYear());
}

function dateVerifierSubmitHandler() {}
