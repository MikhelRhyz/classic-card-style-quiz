const submitBtn = document.querySelector(".submit-btn");
let isAnswerOneCorrect = false;
let isAnswerTwoCorrect = false;
const q1Feedback = document.querySelector("#q1-feedback");
const q2Feedback = document.querySelector("#q2-feedback");

submitBtn.addEventListener("click", () => {
  const q1OptionSelected = document.querySelector("input[name='q1']:checked");
  const q2OptionSelected = document.querySelector("input[name='q2']:checked");
  clear();
  checkAnswerOne(q1OptionSelected);
  checkAnswerTwo(q2OptionSelected);
});

function checkAnswerOne(q1OptionSelected) {
  if (!q1OptionSelected) return;
  let answer1 = q1OptionSelected.value;
  if (answer1 === "Paris") {
    isAnswerOneCorrect = true;
    q1Feedback.classList.add("correct");
    q1OptionSelected.closest("label").classList.add("correct-option");
    q1Feedback.textContent = "Correct answer!";
  } else {
    isAnswerOneCorrect = false;
    q1Feedback.classList.add("wrong");
    q1OptionSelected.closest("label").classList.add("wrong-option");
    q1Feedback.textContent = "wrong answer!";
  }
}

function checkAnswerTwo(q2OptionSelected) {
  if (!q2OptionSelected) return;
  let answer2 = q2OptionSelected.value;
  if (answer2 === "Mars") {
    isAnswerTwoCorrect = true;
    q2Feedback.classList.add("correct");
    q2OptionSelected.closest("label").classList.add("correct-option");
    q2Feedback.textContent = "Correct answer!";
  } else {
    isAnswerTwoCorrect = false;
    q2Feedback.classList.add("wrong");
    q2OptionSelected.closest("label").classList.add("wrong-option");
    q2Feedback.textContent = "wrong answer!";
  }
}

function clear() {
  const q1Options = document.querySelectorAll("input[name='q1']");
  const q2Options = document.querySelectorAll("input[name='q2']");
  q1Feedback.classList.remove("correct");
  q1Options.forEach((q1) => {
    q1.closest("label").classList.remove("correct-option");
    q1.closest("label").classList.remove("wrong-option");
  });

  q2Options.forEach((q2) => {
    q2.closest("label").classList.remove("correct-option");
    q2.closest("label").classList.remove("wrong-option");
  });
  q1Feedback.textContent = "";

  q1Feedback.classList.remove("wrong");

  q2Feedback.classList.remove("correct");
  q2Feedback.textContent = "";

  q2Feedback.classList.remove("wrong");
}
