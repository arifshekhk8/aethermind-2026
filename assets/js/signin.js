const signinForm = document.querySelector("#signin-form");
const signinFeedback = document.querySelector("#signin-feedback");
let submitted = false;

function showFeedback() {
  if (!submitted) return;
  signinFeedback.textContent = document.documentElement.lang === "bn"
    ? "ডেমো সাইন ইন সম্পন্ন। নিচ থেকে একটি রোল বাছুন।"
    : "Demo sign-in complete. Choose a role below to open its workspace.";
}

signinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signinForm.reset();
  submitted = true;
  showFeedback();
});
signinForm.querySelector("button").disabled = false;
document.addEventListener("terraproof-language", showFeedback);
