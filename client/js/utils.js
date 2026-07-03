/* ========== SHARED UTILITIES ========== */

const API = 'http://localhost:5000/api/auth';

// --- Token helpers ---
const getToken = () => localStorage.getItem('token');
const getUser  = () => JSON.parse(localStorage.getItem('user') || 'null');
const setAuth  = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};
const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// --- Toast ---
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- Button loading state ---
function setLoading(btn, loading) {
  if (loading) {
    btn.classList.add('loading');
    btn.disabled = true;
  } else {
    btn.classList.remove('loading');
    btn.disabled = false;
  }
}

// --- Field error ---
function showFieldError(inputEl, message) {
  const group = inputEl.closest('.form-group');
  if (!group) return;
  const err = group.querySelector('.field-error');
  if (err) { err.textContent = message; err.classList.add('show'); }
  inputEl.style.borderColor = 'var(--danger)';
}

function clearFieldError(inputEl) {
  const group = inputEl.closest('.form-group');
  if (!group) return;
  const err = group.querySelector('.field-error');
  if (err) err.classList.remove('show');
  inputEl.style.borderColor = '';
}

// --- Email validator ---
const isValidEmail = (e) => /^\S+@\S+\.\S+$/.test(e);

// --- Password strength ---
function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8)  score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score; // 0-5
}

function updateStrengthBar(fill, score) {
  const pct = (score / 5) * 100;
  const colors = ['#f87171','#fb923c','#facc15','#34d399','#6c63ff'];
  fill.style.width = pct + '%';
  fill.style.background = colors[score - 1] || 'var(--border)';
}

// --- Toggle password visibility ---
function initTogglePassword(btnId, inputId) {
  const btn = document.getElementById(btnId);
  const inp = document.getElementById(inputId);
  if (!btn || !inp) return;
  btn.addEventListener('click', () => {
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    btn.textContent = show ? '🙈' : '👁️';
  });
}

// --- Auth guard: redirect to login if not authenticated ---
function requireAuth() {
  if (!getToken()) {
    window.location.href = '/pages/login.html';
  }
}

// --- Redirect to dashboard if already logged in ---
function redirectIfAuthed() {
  if (getToken()) {
    window.location.href = '/pages/dashboard.html';
  }
}
