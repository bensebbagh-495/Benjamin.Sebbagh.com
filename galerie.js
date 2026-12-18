const photos = Array.from(document.querySelectorAll('.galerie img'));
const lightbox = document.getElementById('lightbox');
const grande = document.getElementById('lb-image');
let courante = 0;

function afficher(i) {
  courante = (i + photos.length) % photos.length;
  grande.src = photos[courante].src;
  grande.alt = photos[courante].alt;
}

function ouvrir(i) {
  afficher(i);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function fermer() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

photos.forEach((img, i) => img.addEventListener('click', () => ouvrir(i)));

lightbox.querySelector('.lb-fermer').addEventListener('click', fermer);
lightbox.querySelector('.lb-prec').addEventListener('click', () => afficher(courante - 1));
lightbox.querySelector('.lb-suiv').addEventListener('click', () => afficher(courante + 1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) fermer();   // clic sur le fond noir
});

document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') fermer();
  if (e.key === 'ArrowLeft') afficher(courante - 1);
  if (e.key === 'ArrowRight') afficher(courante + 1);
});