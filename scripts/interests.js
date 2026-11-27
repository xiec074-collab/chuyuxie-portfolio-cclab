// Revealing a group only changes this page. Reloading restores the black covers.
const interestButtons = document.querySelectorAll('.interest-reveal');
interestButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const group = button.dataset.revealGroup;
    interestButtons.forEach(function (otherButton) {
      if (otherButton.dataset.revealGroup === group) {
        otherButton.classList.add('is-revealed');
        otherButton.setAttribute('aria-pressed', 'true');
      }
    });
  });
});
