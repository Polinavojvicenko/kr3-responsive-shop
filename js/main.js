const dialog = document.getElementById('order-dialog');
const openButton = document.getElementById('open-order-dialog');
const closeButton = document.getElementById('close-order-dialog');
const form = document.getElementById('order-form');
const message = document.getElementById('form-message');

if (dialog && openButton && closeButton) {
  openButton.addEventListener('click', () => dialog.showModal());
  closeButton.addEventListener('click', () => dialog.close());
}

if (form && message) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.checkValidity()) {
      message.hidden = false;
      form.reset();
    }
  });
}

/* Фильтр по породе */
const applyFilter = document.getElementById('apply-filter');
const breedSelect = document.getElementById('filter-breed');
const cards = document.querySelectorAll('.product-grid .product-card');

if (applyFilter && breedSelect) {
  applyFilter.addEventListener('click', () => {
    const selected = breedSelect.value;
    cards.forEach((card) => {
      const breed = card.dataset.breed;
      if (selected === 'all' || breed === selected) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

/* Модальное окно поддержки */
const supportDialog = document.getElementById('support-dialog');
const supportOpen = document.getElementById('open-support-dialog');
const supportClose = document.getElementById('close-support-dialog');

if (supportDialog && supportOpen && supportClose) {
  supportOpen.addEventListener('click', () => supportDialog.showModal());
  supportClose.addEventListener('click', () => supportDialog.close());
}
