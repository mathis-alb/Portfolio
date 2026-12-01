import './style.css'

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
//test de synchro
initModals();