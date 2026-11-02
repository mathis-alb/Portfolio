import './style.css'

/*const skillsModal = document.getElementById('skills-modal');
const skillsOpen = document.getElementById('stat-skills-button');
const skillsClose = document.getElementById('skills-modal-close');

skillsOpen.addEventListener('click', () => {
  skillsModal.showModal();
  document.body.classList.add('overflow-hidden');
});

skillsClose.addEventListener('click', () => skillsModal.close());

// Clic sur le fond sombre : on ferme
skillsModal.addEventListener('click', (event) => {
  if (event.target === skillsModal) skillsModal.close();
});

// Se déclenche pour tous les modes de fermeture (bouton, fond, Échap)
skillsModal.addEventListener('close', () => {
  document.body.classList.remove('overflow-hidden');
});

*/
function initModals() {
  console.log('initModals lancée');

  document.querySelectorAll('[data-modal-open]').forEach((button) => {
    const modal = document.getElementById(button.dataset.modalOpen);
    console.log('bouton trouvé :', button, '| modal :', modal);
    if (!modal) return;

    button.addEventListener('click', () => {
      modal.showModal();
      document.body.classList.add('overflow-hidden');
    });
  });

  document.querySelectorAll('dialog').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      const clickedBackdrop = event.target === modal;
      const clickedClose = event.target.closest('[data-modal-close]');
      if (clickedBackdrop || clickedClose) modal.close();
    });

    modal.addEventListener('close', () => {
      document.body.classList.remove('overflow-hidden');
    });
  });
}

initModals();