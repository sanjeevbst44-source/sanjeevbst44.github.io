// ---- Footer year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Scroll reveal ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- Animated counters ----
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target + '+';
  }
  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => statObserver.observe(el));

// ---- Skill bars ----
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill-fill').forEach(el => skillObserver.observe(el));

// ---- Profile photo upload (local, persisted in localStorage) ----
const photoSlot = document.getElementById('photo-slot');
const photoInput = document.getElementById('photoInput');
const photoPlaceholder = document.getElementById('photoPlaceholder');
const photoError = document.getElementById('photoError');
const STORAGE_KEY = 'alreadyedited_profile_photo';
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_DIM = 600;
const JPEG_QUALITY = 0.85;

function showPhoto(dataUrl) {
  let img = photoSlot.querySelector('img.photo-img');
  if (!img) {
    img = document.createElement('img');
    img.className = 'photo-img';
    img.alt = 'Profile photo';
    photoSlot.appendChild(img);
  }
  img.src = dataUrl;
  photoPlaceholder.style.display = 'none';
  photoError.style.display = 'none';
}

function setError(msg) {
  photoError.textContent = msg;
  photoError.style.display = 'block';
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        const scale = Math.min(1, MAX_DIM / Math.max(width, height));
        width = Math.round(width * scale);
        height = Math.round(height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', JPEG_QUALITY));
      };
      img.onerror = () => reject(new Error('Could not read that image file.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Could not read that image file.'));
    reader.readAsDataURL(file);
  });
}

photoSlot.addEventListener('click', () => photoInput.click());
photoSlot.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    photoInput.click();
  }
});

photoInput.addEventListener('change', async () => {
  const file = photoInput.files && photoInput.files[0];
  photoError.style.display = 'none';
  if (!file) return;
  if (!ACCEPTED.includes(file.type)) {
    setError('Please choose a JPG, PNG, or WEBP image.');
    photoInput.value = '';
    return;
  }
  try {
    const dataUrl = await compressImage(file);
    try {
      localStorage.setItem(STORAGE_KEY, dataUrl);
    } catch (err) {
      setError('That image was too large to save. Please try a smaller photo.');
      return;
    }
    showPhoto(dataUrl);
  } catch (err) {
    setError(err.message || 'Upload failed. Please try another image.');
  }
});

// Restore saved photo on load
(function restorePhoto() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) showPhoto(saved);
  } catch (err) {
    /* localStorage unavailable — just show placeholder */
  }
})();
