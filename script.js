// ELITWEEN — small shared interactions
(() => {
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a[data-page]').forEach(link => {
    if (link.dataset.page === currentFile) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const textarea = document.getElementById('messageText');
  const counter = document.getElementById('charCount');
  const form = document.getElementById('menfessForm');
  const list = document.getElementById('messageList');
  const status = document.getElementById('formStatus');
  const category = document.getElementById('messageCategory');
  const STORAGE_KEY = 'elitween-menfess-preview-v1';

  if (!textarea || !counter || !form || !list || !status || !category) return;

  const readMessages = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(data) ? data.filter(item => item && typeof item.text === 'string') : [];
    } catch (_) { return []; }
  };
  const saveMessages = messages => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); return true; }
    catch (_) { return false; }
  };
  const renderMessages = () => {
    const messages = readMessages();
    list.replaceChildren();
    if (!messages.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-message';
      empty.innerHTML = 'Belum ada pesan tersimpan di perangkat ini.<br>Pesan yang kamu tulis akan muncul di sini sebagai preview pribadi.';
      list.appendChild(empty);
      return;
    }
    messages.slice().reverse().forEach(item => {
      const card = document.createElement('article');
      card.className = 'message-card';
      const label = document.createElement('small');
      label.textContent = `${item.category || 'Message'} · ${item.date || 'Saved locally'}`;
      const text = document.createElement('p');
      text.textContent = item.text;
      card.append(label, text);
      list.appendChild(card);
    });
  };

  textarea.addEventListener('input', () => { counter.textContent = String(textarea.value.length); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = textarea.value.trim();
    if (!text) { status.textContent = 'Tulis pesan terlebih dahulu.'; return; }
    if (text.length > 300) { status.textContent = 'Pesan maksimal 300 karakter.'; return; }
    const messages = readMessages();
    messages.push({ category: category.value, text, date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) });
    if (!saveMessages(messages)) {
      status.textContent = 'Browser tidak dapat menyimpan pesan. Coba lagi di browser lain.';
      return;
    }
    textarea.value = '';
    counter.textContent = '0';
    status.textContent = 'Pesan tersimpan sebagai preview pribadi di perangkat ini.';
    renderMessages();
  });
  renderMessages();
})();
