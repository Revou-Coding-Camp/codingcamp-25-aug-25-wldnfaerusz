// Welcome title personalization using prompt
(function personalizeWelcome() {
  const nameSpan = document.getElementById('visitor-name');
  if (!nameSpan) return;
  const stored = localStorage.getItem('visitor_name');
  let name = stored || '';
  if (!name) {
    // Ask once per session
    try {
      name = prompt('Masukkan nama anda:') || 'Guest';
    } catch (e) {
      name = 'Guest';
    }
    localStorage.setItem('visitor_name', name);
  }
  nameSpan.textContent = name;
})();

// Clock on result card
function updateClock() {
  const el = document.getElementById('now');
  if (el) el.textContent = new Date().toString();
}
setInterval(updateClock, 1000);
updateClock();

// Simple validation + live preview of submitted data
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const birth = document.getElementById('birthdate').value;
    const gender = (form.querySelector('input[name="gender"]:checked') || {}).value || '';
    const message = document.getElementById('message-text').value.trim();

    if (!name || !birth || !gender || !message) {
      alert('Semua field wajib diisi.');
      return;
    }

    document.getElementById('r-name').textContent = name;
    document.getElementById('r-birth').textContent = birth;
    document.getElementById('r-gender').textContent = gender;
    document.getElementById('r-message').textContent = message;

    form.reset();
  });
}

