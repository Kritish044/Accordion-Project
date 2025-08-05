// Get all FAQ question elements
const questions = document.querySelectorAll('.faq-question');

// Loop through each question
questions.forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;

    // Toggle the answer's visibility
    if (answer.style.display === 'block') {
      answer.style.display = 'none'; // hide if open
    } else {
      answer.style.display = 'block'; // show if hidden
    }
  });
});
