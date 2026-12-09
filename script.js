(() => {
  'use strict';

  const openButton = document.getElementById('openLetterBtn');
  const closeButton = document.getElementById('closeLetterBtn');
  const modal = document.getElementById('birthdayModal');
  const musicButton = document.getElementById('musicToggle');
  const music = document.getElementById('bgMusic');
  const wishText = document.getElementById('wishText');
  const heartsLayer = document.getElementById('floatingHearts');

  const birthdayWish = [
    'Happy Birthday, Ohana! ❤️🎂',
    '',
    'I hope your special day is as beautiful and wonderful as you are. May life always give you countless reasons to smile, endless happiness, and everything your heart wishes for.',
    '',
    'Keep being the amazing person you are, never lose that beautiful smile, and always believe in yourself. I genuinely wish you nothing but the best in life.',
    '',
    'May this new chapter bring you unforgettable memories, exciting opportunities, and lots of happiness. Enjoy your day to the fullest. You deserve all the love and happiness in the world! 💝✨'
  ].join('\n');

  const wishCharacters = Array.from(birthdayWish);
  let typingTimer = null;
  let musicIsPlaying = false;
  let previousFocus = null;

  function updateMusicButton() {
    musicButton.classList.toggle('is-playing', musicIsPlaying);
    musicButton.innerHTML = musicIsPlaying
      ? '<span class="music-note" aria-hidden="true">Ⅱ</span>'
      : '<span class="music-note" aria-hidden="true">♫</span>';
    musicButton.setAttribute('aria-label', musicIsPlaying ? 'Pause birthday music' : 'Play birthday music');
    musicButton.title = musicIsPlaying ? 'Pause music' : 'Play music';
  }

  async function toggleMusic() {
    if (!music) return;
    if (music.paused) {
      try {
        await music.play();
        musicIsPlaying = true;
      } catch (error) {
        musicIsPlaying = false;
        musicButton.title = 'Tap again to play music';
      }
    } else {
      music.pause();
      musicIsPlaying = false;
    }
    updateMusicButton();
  }

  function startWishTyping() {
    window.clearInterval(typingTimer);
    wishText.textContent = '';

    // The message starts by itself as soon as the letter opens—no hover needed.
    let index = 0;
    typingTimer = window.setInterval(() => {
      wishText.textContent = wishCharacters.slice(0, index + 1).join('');
      index += 1;
      if (index >= wishCharacters.length) {
        window.clearInterval(typingTimer);
        typingTimer = null;
      }
    }, 14);
  }

  function openLetter() {
    previousFocus = document.activeElement;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeButton.focus();
    startWishTyping();

    // Starting music here is allowed by the browser because this follows a user tap.
    if (music.paused) toggleMusic();
  }

  function closeLetter() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    window.clearInterval(typingTimer);
    typingTimer = null;
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  function createFloatingHeart() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.35 ? '♥' : '♡';
    heart.style.left = `${Math.random() * 96 + 2}%`;
    heart.style.setProperty('--size', `${12 + Math.random() * 15}px`);
    heart.style.setProperty('--duration', `${5 + Math.random() * 3}s`);
    heart.style.setProperty('--drift', `${Math.round(Math.random() * 90 - 45)}px`);
    heartsLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 8500);
  }

  openButton.addEventListener('click', openLetter);
  closeButton.addEventListener('click', closeLetter);
  musicButton.addEventListener('click', toggleMusic);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeLetter();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('active')) closeLetter();
  });

  music.addEventListener('play', () => { musicIsPlaying = true; updateMusicButton(); });
  music.addEventListener('pause', () => { musicIsPlaying = false; updateMusicButton(); });
  music.addEventListener('ended', () => { musicIsPlaying = false; updateMusicButton(); });

  updateMusicButton();
  createFloatingHeart();
  window.setInterval(createFloatingHeart, 1150);
})();
