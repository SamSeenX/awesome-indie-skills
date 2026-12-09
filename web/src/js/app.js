document.addEventListener('click', async (event) => {
  const btn = event.target.closest('[data-copy]');
  if (!btn) return;
  const text = btn.getAttribute('data-copy');
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const prev = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => {
      btn.textContent = prev;
    }, 1500);
  } catch {
    btn.textContent = 'Failed';
  }
});

const searchInput = document.getElementById('search-input');
const typeSelect = document.getElementById('filter-type');
const categorySelect = document.getElementById('filter-category');
const toolSelect = document.getElementById('filter-tool');
const countLabel = document.getElementById('results-count');
const cards = [...document.querySelectorAll('[data-entry]')];

function applyFilters() {
  if (!cards.length) return;
  const q = (searchInput?.value || '').trim().toLowerCase();
  const type = typeSelect?.value || '';
  const category = categorySelect?.value || '';
  const tool = toolSelect?.value || '';
  let visible = 0;

  for (const card of cards) {
    const hay = card.dataset.search || '';
    const matchQ = !q || hay.includes(q);
    const matchType = !type || card.dataset.type === type;
    const matchCategory = !category || card.dataset.category === category;
    const matchTool = !tool || (card.dataset.tools || '').split('|').includes(tool);
    const show = matchQ && matchType && matchCategory && matchTool;
    card.hidden = !show;
    if (show) visible += 1;
  }

  if (countLabel) {
    countLabel.textContent = `Showing ${visible} of ${cards.length} entries`;
  }
}

[searchInput, typeSelect, categorySelect, toolSelect].forEach((el) => {
  if (el) el.addEventListener('input', applyFilters);
  if (el && el.tagName === 'SELECT') el.addEventListener('change', applyFilters);
});
