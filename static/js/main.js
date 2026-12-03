const menuButton = document.querySelector(".menu-button");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.offsetWidth &&
      menuButton.getAttribute("aria-expanded") === "true") {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }
});

menuButton.hidden = false;

const subjectFilter = document.querySelector(".subject-filter");
if (subjectFilter && window.matchMedia("(max-width: 880px)").matches) {
  subjectFilter.open = false;
}

const extraSubjects = document.querySelector(".extra-subjects");
if (extraSubjects) {
  extraSubjects.addEventListener("invalid", () => { extraSubjects.open = true; }, true);
}

const quiz = document.querySelector(".quiz");
const quizProgress = document.querySelector(".quiz-progress");

if (quiz && quizProgress) {
  const progressBar = quizProgress.querySelector("progress");
  const answeredCount = document.getElementById("quiz-answered");
  const questionLinks = document.querySelectorAll(".quiz-nav__links a");

  const updateProgress = () => {
    const answered = quiz.querySelectorAll("input[type=radio]:checked").length;
    progressBar.value = answered;
    answeredCount.textContent = answered;

    for (const link of questionLinks) {
      const question = document.getElementById(link.hash.slice(1));
      const hasAnswer = Boolean(question.querySelector("input:checked"));
      const number = link.textContent.trim();
      link.classList.toggle("is-answered", hasAnswer);
      link.setAttribute("aria-label", `Вопрос ${number}, ${hasAnswer ? "есть ответ" : "без ответа"}`);
    }
  };

  quiz.addEventListener("change", updateProgress);
  window.addEventListener("pageshow", updateProgress);
  updateProgress();
  quizProgress.hidden = false;
}
