// DealSleuth entry point: wires the controls to the filter and render
// modules, keeps the URL hash in sync, and renders the first view.
import { CATEGORIES, STORES, VERDICTS } from './deals.js';
import { MIN_DISCOUNTS, SORTS, filterDeals, sortDeals, stateFromHash, stateToHash } from './filters.js';
import { renderDeals, renderStats } from './render.js';

const state = stateFromHash();

function fillSelect(select, options, labels) {
  select.replaceChildren();
  options.forEach((value, i) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = labels ? labels[i] : value;
    select.append(option);
  });
}

function applyStateToControls() {
  document.getElementById('search').value = state.query;
  document.getElementById('category').value = state.category;
  document.getElementById('store').value = state.store;
  document.getElementById('min-discount').value = String(state.minDiscount);
  document.getElementById('verdict').value = state.verdict;
  document.getElementById('sort').value = state.sort;
}

function refresh() {
  const filtered = filterDeals(state);
  renderDeals(sortDeals(filtered, state.sort));
  const hash = stateToHash(state);
  if (window.location.hash !== hash) {
    history.replaceState(null, '', hash || window.location.pathname + window.location.search);
  }
}

function buildControls() {
  fillSelect(document.getElementById('category'), CATEGORIES);
  fillSelect(document.getElementById('store'), STORES);
  fillSelect(
    document.getElementById('min-discount'),
    MIN_DISCOUNTS.map(String),
    MIN_DISCOUNTS.map((n) => (n === 0 ? 'Any discount' : n + '% off or more'))
  );
  fillSelect(document.getElementById('verdict'), ['All', ...Object.keys(VERDICTS)], [
    'Any verdict',
    ...Object.values(VERDICTS).map((v) => v.label)
  ]);
  fillSelect(document.getElementById('sort'), Object.keys(SORTS), Object.values(SORTS));

  document.getElementById('search').addEventListener('input', (event) => {
    state.query = event.target.value;
    refresh();
  });
  document.getElementById('category').addEventListener('change', (event) => {
    state.category = event.target.value;
    refresh();
  });
  document.getElementById('store').addEventListener('change', (event) => {
    state.store = event.target.value;
    refresh();
  });
  document.getElementById('min-discount').addEventListener('change', (event) => {
    state.minDiscount = Number(event.target.value);
    refresh();
  });
  document.getElementById('verdict').addEventListener('change', (event) => {
    state.verdict = event.target.value;
    refresh();
  });
  document.getElementById('sort').addEventListener('change', (event) => {
    state.sort = event.target.value;
    refresh();
  });
  document.getElementById('reset').addEventListener('click', () => {
    state.query = '';
    state.category = 'All';
    state.store = 'All';
    state.minDiscount = 0;
    state.verdict = 'All';
    state.sort = 'saving';
    applyStateToControls();
    refresh();
  });
}

buildControls();
applyStateToControls();
renderStats();
refresh();
