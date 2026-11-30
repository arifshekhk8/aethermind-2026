const signinForm = document.querySelector("#signin-form");
const signinFeedback = document.querySelector("#signin-feedback");

signinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signinForm.reset();
  signinFeedback.textContent = "Demo sign-in complete. Select a staff role below to preview its scope.";
});
signinForm.querySelector("button").disabled = false;

const roleOptions = document.querySelectorAll(".role-option");
const roleFeedback = document.querySelector("#role-feedback");

for (const option of roleOptions) {
  option.addEventListener("click", () => {
    for (const role of roleOptions) {
      role.setAttribute("aria-pressed", String(role === option));
    }
    roleFeedback.textContent = `${option.dataset.role} selected. This workspace is planned for a later update.`;
  });
  option.disabled = false;
}
