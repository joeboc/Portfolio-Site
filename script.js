const hireButton = document.querySelector("#hire-button");
const hireDialog = document.querySelector("#hire-dialog");
const closeHireDialogButton = document.querySelector("#close-hire-dialog");
const hireForm = document.querySelector("#hire-form");

hireButton.addEventListener("click", () => {
    hireDialog.showModal();
});

closeHireDialogButton.addEventListener("click", () => {
    hireDialog.close();
});

hireForm.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Request filed. A highly questionable review process has begun.");

    hireForm.reset();
    hireDialog.close();
});