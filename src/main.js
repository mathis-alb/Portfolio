import './style.css'

const skillsModal = document.getElementById('skills-modal');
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
