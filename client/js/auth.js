/* ========== REGISTER ========== */
async function handleRegister(e) {
  e.preventDefault();

  const nameEl  = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const passEl  = document.getElementById('password');
  const confEl  = document.getElementById('confirmPassword');
  const btn     = document.getElementById('registerBtn');

  // Clear previous errors
  [nameEl, emailEl, passEl, confEl].forEach(clearFieldError);

  let valid = true;

  if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
    showFieldError(nameEl, 'Name must be at least 2 characters');
    valid = false;
  }
  if (!isValidEmail(emailEl.value.trim())) {
    showFieldError(emailEl, 'Enter a valid email address');
    valid = false;
  }
  if (passEl.value.length < 8) {
    showFieldError(passEl, 'Password must be at least 8 characters');
    valid = false;
  }
  if (passEl.value !== confEl.value) {
    showFieldError(confEl, 'Passwords do not match');
    valid = false;
  }
  if (!valid) return;

  setLoading(btn, true);

  try {
    const res = await fetch(`${API}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        password: passEl.value,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setAuth(data.token, data.user);
      showToast('Account created! Redirecting...', 'success');
      setTimeout(() => { window.location.href = '/pages/dashboard.html'; }, 1200);
    } else {
      showToast(data.message || 'Registration failed', 'error');
    }
  } catch {
    showToast('Server unreachable. Is the backend running?', 'error');
  } finally {
    setLoading(btn, false);
  }
}

/* ========== LOGIN ========== */
async function handleLogin(e) {
  e.preventDefault();

  const emailEl = document.getElementById('email');
  const passEl  = document.getElementById('password');
  const btn     = document.getElementById('loginBtn');

  [emailEl, passEl].forEach(clearFieldError);

  let valid = true;
  if (!isValidEmail(emailEl.value.trim())) {
    showFieldError(emailEl, 'Enter a valid email address');
    valid = false;
  }
  if (!passEl.value) {
    showFieldError(passEl, 'Password is required');
    valid = false;
  }
  if (!valid) return;

  setLoading(btn, true);

  try {
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: emailEl.value.trim(),
        password: passEl.value,
      }),
    });

    const data = await res.json();

    if (data.success) {
      // Remember me
      if (document.getElementById('remember')?.checked) {
        localStorage.setItem('rememberedEmail', emailEl.value.trim());
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      setAuth(data.token, data.user);
      showToast('Welcome back! Redirecting...', 'success');
      setTimeout(() => { window.location.href = '/pages/dashboard.html'; }, 1200);
    } else {
      showToast(data.message || 'Login failed', 'error');
    }
  } catch {
    showToast('Server unreachable. Is the backend running?', 'error');
  } finally {
    setLoading(btn, false);
  }
}

/* ========== LOGOUT ========== */
async function handleLogout() {
  try {
    await fetch(`${API}/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
  } catch { /* silent */ }
  clearAuth();
  window.location.href = '/pages/login.html';
}
