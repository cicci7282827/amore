let step = 1;

function next() {
  document.getElementById(`s${step}`).classList.remove('active');
  step++;
  document.getElementById(`s${step}`).classList.add('active');
}

function openLetter() {
  document.getElementById('letterBox').style.display = 'flex';

  // Avvia la musica
  document.getElementById('music').src =
    "https://www.youtube.com/embed/8kYkciD9VjU?autoplay=1&loop=1&playlist=8kYkciD9VjU";
}

function closeLetter() {
  document.getElementById('letterBox').style.display = 'none';

  // Ferma la musica
  document.getElementById('music').src = "";
}