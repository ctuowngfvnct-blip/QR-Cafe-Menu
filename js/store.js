/* STATE: the customer's language and cart, and everything that changes them. */

const STORAGE_KEY = 'na-cafe-order';

const state = {
  lang: 'en',
  cart: [],     // lines: { uid, itemId, qty, sugar, ice, milk, serve, notes: [] }
  draft: null,  // the line being edited in the options sheet
};

/* ---------- saving: survives a reload, forgotten when the tab closes ---------- */
function loadState() {
  const phoneLang = (navigator.language || '').slice(0, 2);
  state.lang = isLang(phoneLang) ? phoneLang : 'en';
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
    if (isLang(saved.lang)) state.lang = saved.lang;
    state.cart = (saved.cart || []).filter(line => findItem(line.itemId));
  } catch { /* storage blocked or damaged: start with an empty order */ }
}

function saveState() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ lang: state.lang, cart: state.cart }));
  } catch { /* storage blocked: the order still works until the page reloads */ }
}

/* ---------- wording ---------- */
function isLang(code) { return LANGS.some(lang => lang.code === code); }
function t(key, lang = state.lang) { return TEXT[key][lang] ?? TEXT[key].en; }
function countText(n) { return COUNT_TEXT[state.lang](n); }
function priceText(thousands) { return `${thousands.toLocaleString('vi-VN')}k`; }

/* ---------- cart ---------- */
function findLine(uid) { return state.cart.find(line => line.uid === uid); }
function lineTotal(line) { return findItem(line.itemId).price * line.qty; }
function cartTotal() { return state.cart.reduce((sum, line) => sum + lineTotal(line), 0); }
function cartCount() { return state.cart.reduce((sum, line) => sum + line.qty, 0); }

function newLine(itemId) {
  const line = { itemId, qty: 1, notes: [] };
  for (const group of groupsFor(findItem(itemId))) line[group] = OPTION_GROUPS[group].usual;
  // Someone taking one drink away is most likely taking the next one away too.
  const previous = state.cart.at(-1);
  if (previous) line.serve = previous.serve;
  return line;
}

/* Adds a new line, or replaces the existing one when `line` has a uid. */
function saveLine(line) {
  if (line.uid) state.cart = state.cart.map(old => (old.uid === line.uid ? line : old));
  else state.cart.push({ ...line, uid: Date.now().toString(36) });
}

function removeLine(uid) { state.cart = state.cart.filter(line => line.uid !== uid); }

/* ---------- options ---------- */
function groupsFor(item) {
  return Object.keys(OPTION_GROUPS).filter(group => group === 'serve' || item.options.includes(group));
}

function notesFor(line) {
  const { options } = findItem(line.itemId);
  const notes = [];
  if (options.includes('ice') && line.ice !== 'iceNone') notes.push('iceSide');
  if (options.includes('straw')) notes.push('extraStraw', 'noStraw');
  return notes;
}

function toggleNote(line, note) {
  const opposite = { extraStraw: 'noStraw', noStraw: 'extraStraw' }[note];
  line.notes = line.notes.includes(note)
    ? line.notes.filter(other => other !== note)
    : [...line.notes.filter(other => other !== opposite), note];
}

function chooseOption(line, group, value) {
  line[group] = value;
  line.notes = line.notes.filter(note => notesFor(line).includes(note)); // "no ice" cancels "ice on the side"
}

/* ---------- suggestion ---------- */
/* The dish to suggest right now, or undefined once it is already in the cart. */
function suggestedItem() {
  const alreadyOrdered = state.cart.some(line => line.itemId === SUGGESTED_ITEM);
  return alreadyOrdered ? undefined : findItem(SUGGESTED_ITEM);
}
