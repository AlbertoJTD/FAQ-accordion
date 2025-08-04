document.addEventListener('DOMContentLoaded', () => {
  let questionsSection = document.querySelectorAll('.card__dropdown');

  questionsSection.forEach(question => {
    question.addEventListener('click', () => {
      let iconMinus = question.querySelector('img[name="icon-minus"]');
      let iconPlus = question.querySelector('img[name="icon-plus"]');

      iconMinus.style.display = iconMinus.style.display === 'none' ? 'block' : 'none';
      iconPlus.style.display = iconPlus.style.display === 'none' ? 'block' : 'none';

      const paragraph = question.querySelector('.card__dropdown--paragraph');
      paragraph?.classList.toggle('hidden');
    });
  });
});
