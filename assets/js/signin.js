const signinForm = document.querySelector("#signin-form");
const signinFeedback = document.querySelector("#signin-feedback");
let submitted = false;

function showFeedback() {
  if (!submitted) return;
  signinFeedback.textContent = document.documentElement.lang === "bn"
    ? "ফর্মের ডেমো সম্পন্ন হয়েছে। চালিয়ে যেতে একটি পোর্টাল খুলুন।"
    : "Form demo complete. Open a workspace to continue.";
}

signinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signinForm.reset();
  submitted = true;
  showFeedback();
});
signinForm.querySelector("button").disabled = false;
document.addEventListener("terraproof-language", showFeedback);
