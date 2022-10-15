let dateVerifierForm;

function onLoad() {
  dateVerifierForm = document.querySelector("#date-verifier");
  addNumbersToSelectors();
}

function addNumbersToSelectors() {
  const today = new Date();

  const daySelect = document.querySelector("#date-verifier > #day");
  const monthSelect = document.querySelector("#date-verifier > #month");
  const yearSelect = document.querySelector("#date-verifier > #year");

  for (let i = 1; i <= 31; i++) {
    const option = document.createElement("option");

    option.innerHTML = `${i}`;
    daySelect.append(option);
  }
  for (let i = 1; i <= 12; i++) {
    const option = document.createElement("option");

    option.innerHTML = `${i}`;
    monthSelect.append(option);
  }
  for (let i = 1900; i <= today.getFullYear(); i++) {
    const option = document.createElement("option");

    option.innerHTML = `${i}`;
    yearSelect.append(option);
  }
}

function dateVerifierSubmitHandler() {}
