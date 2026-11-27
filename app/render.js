// Rendering for DealSleuth: deal cards, stats and the empty state.
// Builds DOM nodes with textContent where user input lands, so a search
// term can never inject markup.
import { CHECKED, DEALS, VERDICTS } from './deals.js';
import { discountPct, savingUsd } from './filters.js';

export function money(value) {
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(value) {
  return '$' + Math.round(value).toLocaleString('en-US');
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderStats() {
  const total = DEALS.length;
  const avgDiscount = Math.round(DEALS.reduce((sum, d) => sum + discountPct(d), 0) / total);
  const biggest = DEALS.reduce((best, d) => (savingUsd(d) > savingUsd(best) ? d : best), DEALS[0]);
  const newLows = DEALS.filter((d) => d.verdict === 'new-low').length;
  document.getElementById('stat-deals').textContent = String(total);
  document.getElementById('stat-avg').textContent = avgDiscount + '%';
  document.getElementById('stat-biggest').textContent = moneyShort(savingUsd(biggest));
  document.getElementById('stat-newlows').textContent = String(newLows);
  document.getElementById('stat-biggest-name').textContent = biggest.name;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savingUsd(deal);
  const verdict = VERDICTS[deal.verdict];

  const card = el('article', 'deal-card verdict-' + deal.verdict);

  const top = el('div', 'deal-top');
  const store = el('span', 'store-badge', deal.store);
  const category = el('span', 'category-badge', deal.category);
  top.append(store, category);
  card.append(top);

  const name = el('h3', 'deal-name', deal.name);
  const detail = el('p', 'deal-detail', deal.detail);
  card.append(name, detail);

  const prices = el('div', 'deal-prices');
  const sale = el('span', 'sale-price', money(deal.sale));
  const usual = el('span', 'usual-price', money(deal.usual));
  const pctBadge = el('span', 'pct-badge', '-' + pct + '%');
  prices.append(sale, usual, pctBadge);
  card.append(prices);

  const savedLine = el('p', 'deal-saved', 'You save ' + money(saved) + ' (' + pct + '% off)');
  card.append(savedLine);

  const verdictRow = el('div', 'verdict-row');
  const badge = el('span', 'verdict-badge verdict-' + deal.verdict, verdict.label);
  const note = el('span', 'verdict-note', verdict.note);
  verdictRow.append(badge, note);
  card.append(verdictRow);

  const evidence = el('p', 'deal-evidence', deal.evidence);
  card.append(evidence);

  const meta = el('p', 'deal-meta');
  meta.append(document.createTextNode('Checked ' + CHECKED + ' · Source: ' + deal.source));
  card.append(meta);

  const link = el('a', 'deal-link', 'View at ' + deal.store + ' →');
  link.href = deal.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'View ' + deal.name + ' at ' + deal.store);
  card.append(link);

  return card;
}

export function renderDeals(deals) {
  const grid = document.getElementById('deal-grid');
  grid.replaceChildren();
  const count = document.getElementById('result-count');
  if (deals.length === 0) {
    count.textContent = 'No deals match those filters.';
    const empty = el('p', 'empty-state', 'Nothing matches — try a different search or loosen the filters.');
    grid.append(empty);
    return;
  }
  count.textContent = deals.length + (deals.length === 1 ? ' deal' : ' deals') + ' found';
  for (const deal of deals) grid.append(dealCard(deal));
}
