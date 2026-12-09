document.addEventListener('DOMContentLoaded', () => {
  const revealButton = document.querySelector('#reveal-glide');
  const answer = document.querySelector('#glide-answer');
  revealButton.addEventListener('click', () => {
    const opening = answer.hidden;
    answer.hidden = !opening;
    revealButton.setAttribute('aria-expanded', String(opening));
    revealButton.textContent = opening ? 'Hide the practice answer' : 'Reveal the practice answer';
  });

  const quiz = document.querySelector('#quiz-form');
  const result = document.querySelector('#quiz-result');
  quiz.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = new FormData(quiz);
    const answered = ['q1', 'q2'].every((name) => answers.has(name));
    if (!answered) {
      result.textContent = 'Please answer both questions before checking.';
      return;
    }
    const score = Number(answers.get('q1') === 'eps') + Number(answers.get('q2') === 'steady');
    result.textContent = `You got ${score} of 2 correct. ${score === 2 ? 'Excellent—keep practicing the symbols in context.' : 'Review the vowel chart and pure-vowel explanation, then try again.'}`;
  });
});
