// Filter, search and sort logic for DealSleuth.
// Pure functions over the deal list; no network, no storage.
import { DEALS } from './deals.js';

export const SORTS = {
  saving: 'Biggest saving ($)',
  discount: 'Biggest discount (%)',
  priceLow: 'Lowest price',
  priceHigh: 'Highest price'
};

export const MIN_DISCOUNTS = [0, 20, 30, 40, 50];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingUsd(deal) {
  return deal.usual - deal.sale;
}

export function filterDeals(state) {
  const query = state.query.trim().toLowerCase();
  return DEALS.filter((deal) => {
    if (state.category !== 'All' && deal.category !== state.category) return false;
    if (state.store !== 'All' && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (state.verdict !== 'All' && deal.verdict !== state.verdict) return false;
    if (query) {
      const haystack = (deal.name + ' ' + deal.detail + ' ' + deal.store + ' ' + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sortKey) {
  const sorted = [...deals];
  if (sortKey === 'saving') sorted.sort((a, b) => savingUsd(b) - savingUsd(a));
  else if (sortKey === 'discount') sorted.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sortKey === 'priceLow') sorted.sort((a, b) => a.sale - b.sale);
  else if (sortKey === 'priceHigh') sorted.sort((a, b) => b.sale - a.sale);
  return sorted;
}

export function defaultState() {
  return { query: '', category: 'All', store: 'All', minDiscount: 0, verdict: 'All', sort: 'saving' };
}

// Read the initial state from the URL hash, e.g.
// #category=TVs&min=50&sort=discount&q=watch
// Lets a filtered view be shared and screenshotted.
export function stateFromHash() {
  const state = defaultState();
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return state;
  const params = new URLSearchParams(hash);
  if (params.get('q')) state.query = params.get('q');
  if (params.get('category')) state.category = params.get('category');
  if (params.get('store')) state.store = params.get('store');
  if (params.get('min')) state.minDiscount = Number(params.get('min')) || 0;
  if (params.get('verdict')) state.verdict = params.get('verdict');
  if (params.get('sort')) state.sort = params.get('sort');
  return state;
}

export function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.category !== 'All') params.set('category', state.category);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.minDiscount) params.set('min', String(state.minDiscount));
  if (state.verdict !== 'All') params.set('verdict', state.verdict);
  if (state.sort !== 'saving') params.set('sort', state.sort);
  const text = params.toString();
  return text ? '#' + text : '';
}
