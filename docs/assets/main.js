/* Shared UI helpers: copy-to-clipboard on code blocks. */
(function () {
  function attachCopy() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', () => {
        const pre = btn.closest('.code')?.querySelector('pre');
        const text = (pre?.innerText || '').trim();
        navigator.clipboard.writeText(text).then(() => {
          const old = btn.textContent;
          btn.textContent = 'copied!';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = old;
            btn.classList.remove('copied');
          }, 1400);
        });
      });
    });
  }
  if (document.readyState !== 'loading') attachCopy();
  else document.addEventListener('DOMContentLoaded', attachCopy);
})();
