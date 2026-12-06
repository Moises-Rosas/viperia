const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.getElementById('modal-close');

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Tarjetas de especialidades
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', () => openModal(card.dataset.title, card.dataset.text));
});

// Botón "Consultar mi cita": abre el modal de la especialidad elegida
const select = document.getElementById('especialidad');
document.getElementById('btn-consultar').addEventListener('click', () => {
  const value = select.value;
  const card = [...document.querySelectorAll('.card')].find((c) => c.dataset.title === value);
  if (card) {
    openModal(card.dataset.title, card.dataset.text);
  } else {
    openModal('Necesito orientación', 'Nuestro equipo te ayuda a encontrar al especialista adecuado. Llámanos y te orientamos desde el primer contacto.');
  }
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
