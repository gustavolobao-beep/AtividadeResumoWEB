const input = document.getElementById('numero');

function isAllowedKey(e) {
  const code = e.key;
  if (
    code === 'Backspace' || code === 'Delete' ||
    code === 'ArrowLeft' || code === 'ArrowRight' ||
    code === 'ArrowUp' || code === 'ArrowDown' ||
    code === 'Tab' || code === 'Home' || code === 'End' ||
    (e.ctrlKey || e.metaKey)
  ) return true;
  return /^[0-9]$/.test(code);
}

input.addEventListener('keydown', (e) => {
  if (!isAllowedKey(e)) {
    e.preventDefault();
  }
});

input.addEventListener('paste', (e) => {
  const text = (e.clipboardData || window.clipboardData).getData('text');
  if (!/^\d+$/.test(text)) {
    e.preventDefault();
  }
});

input.addEventListener('input', () => {
  input.value = input.value.replace(/\D+/g, '');
});
