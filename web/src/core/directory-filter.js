/**
 * Directory Search, Pill Filter Toggles, and Copy-to-Clipboard
 */
export function initDirectory() {
  document.addEventListener('click', async (event) => {
    const copyBtn = event.target.closest('[data-copy]');
    if (copyBtn) {
      const text = copyBtn.getAttribute('data-copy');
      if (!text) return;
      const orig = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Copied';
      } catch {
        copyBtn.textContent = 'Failed';
      }
      setTimeout(() => { copyBtn.textContent = orig; }, 1600);
      return;
    }

    const pill = event.target.closest('[data-filter-group]');
    if (pill) {
      const group = pill.getAttribute('data-filter-group');
      document.querySelectorAll(`[data-filter-group="${group}"]`).forEach((btn) => {
        btn.setAttribute('aria-pressed', btn === pill ? 'true' : 'false');
      });
      applyFilters();
    }
  });

  const searchInput = document.getElementById('dir-search');
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }
}

function getActive(group) {
  const active = document.querySelector(`[data-filter-group="${group}"][aria-pressed="true"]`);
  return active ? active.getAttribute('data-filter-value') || '' : '';
}

function applyFilters() {
  const cards = [...document.querySelectorAll('[data-entry]')];
  if (!cards.length) return;
  const q = (document.getElementById('dir-search')?.value || '').trim().toLowerCase();
  const type = getActive('type');
  const category = getActive('category');
  const tool = getActive('tool');
  let visible = 0;

  for (const card of cards) {
    const matchQ = !q || (card.dataset.search || '').includes(q);
    const matchType = !type || card.dataset.type === type;
    const matchCat = !category || card.dataset.category === category;
    const matchTool = !tool || (card.dataset.tools || '').split('|').includes(tool);
    const show = matchQ && matchType && matchCat && matchTool;
    card.hidden = !show;
    if (show) visible += 1;
  }

  const countEl = document.getElementById('dir-count');
  if (countEl) countEl.textContent = `Showing ${visible} of ${cards.length} entries`;
}
