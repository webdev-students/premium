let mobileIconOpen = document.querySelector('.mobile-icon-open');
let mobileIconClose = document.querySelector('.mobile-icon-close');
let mobileMenuSection = document.querySelector('.mobile-menu-section');

mobileIconOpen.addEventListener('click', () => {
  mobileMenuSection.style.display = 'flex';
  mobileIconOpen.style.display = 'none';
  mobileIconClose.style.display = 'flex';
});

mobileIconClose.addEventListener('click', () => {
  mobileMenuSection.style.display = 'none';
  mobileIconOpen.style.display = 'flex';
  mobileIconClose.style.display = 'none';
});
