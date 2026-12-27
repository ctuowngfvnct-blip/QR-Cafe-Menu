/* APP: reads the address, draws the matching screen, and reacts to taps.

   Address                 Screen
   #/                      home
   #/coffee                a category
   #/coffee/cf_den         …with the options sheet open for an item
   #/cart                  cart
   #/cart/<line uid>       …with the options sheet open to edit a line
   #/ticket  #/not-found   */

let route = { page: 'home', sheet: null };
let languagesOpen = false;
let openedFromPage = false; // was the sheet opened by a tap (true) or by a reload/link (false)?

const $ = id => document.getElementById(id);

/* ---------- routing ---------- */
function readRoute() {
  const [page, sheet] = location.hash.replace(/^#\/?/, '').split('/');
  const isCategory = CATEGORIES.some(category => category.id === page);

  if (page === 'cart' || page === 'ticket') {
    if (page === 'ticket' && state.cart.length) return { page, sheet: null };
    return { page: 'cart', sheet: findLine(sheet) ? sheet : null };
  }
  if (page === 'not-found') return { page, sheet: null };
  return { page: isCategory ? page : 'home', sheet: findItem(sheet) ? sheet : null };
}

function onRouteChange() {
  const previous = route;
  route = readRoute();
  const samePage = previous.page === route.page;

  openedFromPage = samePage && !previous.sheet && !!route.sheet;
  languagesOpen = false;
  if (!route.sheet) state.draft = null;
  else if (route.page === 'cart') state.draft = structuredClone(findLine(route.sheet));
  else state.draft = newLine(route.sheet);

  render();
  if (!samePage) window.scrollTo(0, 0);
}

function closeItemSheet() {
  if (openedFromPage) history.back();
  else location.replace(route.page === 'home' ? '#/' : `#/${route.page}`);
}

/* ---------- drawing ---------- */
const lastHtml = new Map();

/* Skips the update when nothing changed, so images do not flicker behind a sheet. */
function draw(id, html) {
  if (lastHtml.get(id) === html) return false;
  lastHtml.set(id, html);
  $(id).innerHTML = html;
  return true;
}

function pageView() {
  switch (route.page) {
    case 'home':      return homeView();
    case 'cart':      return cartView();
    case 'ticket':    return ticketView();
    case 'not-found': return notFoundView();
    default:          return categoryView(route.page);
  }
}

function render() {
  document.documentElement.lang = state.lang;

  if (draw('page', pageView())) centerActiveChip();

  const showCartBar = state.cart.length > 0 && !['cart', 'ticket'].includes(route.page);
  draw('cartBar', showCartBar ? cartBarView() : '');

  // Closed sheets keep their content so it stays visible while they slide away.
  if (state.draft) draw('itemSheet', itemSheetView(state.draft));
  if (languagesOpen) draw('langSheet', langSheetView());
  $('itemSheet').classList.toggle('open', !!state.draft);
  $('langSheet').classList.toggle('open', languagesOpen);
  document.body.classList.toggle('overlay-open', !!state.draft || languagesOpen);
}

function centerActiveChip() {
  const chip = document.querySelector('.chip.active');
  if (!chip) return;
  const bar = chip.parentElement;
  bar.scrollLeft = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
}

/* ---------- taps: data-action="name" in views.js calls actions[name] ---------- */
const actions = {
  'open-languages': () => { languagesOpen = true; },
  'set-language': ({ lang }) => { state.lang = lang; languagesOpen = false; },
  'close-overlay': () => {
    if (languagesOpen) languagesOpen = false;
    else if (state.draft) closeItemSheet();
  },

  'choose': ({ group, value }) => chooseOption(state.draft, group, value),
  'toggle-note': ({ note }) => toggleNote(state.draft, note),
  'change-qty': ({ by }) => { state.draft.qty = Math.max(1, state.draft.qty + Number(by)); },
  'save-line': () => {
    saveLine(state.draft);
    state.draft = null; // a second tap must not add the item twice
    closeItemSheet();
  },

  'remove-line': ({ uid }) => removeLine(uid),
  'add-suggestion': () => saveLine(newLine(SUGGESTED_ITEM)),
  'new-order': () => {
    state.cart = [];
    location.hash = '#/';
  },
};

const NEEDS_DRAFT = ['choose', 'toggle-note', 'change-qty', 'save-line'];

document.addEventListener('click', event => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const { action } = target.dataset;
  if (NEEDS_DRAFT.includes(action) && !state.draft) return; // the sheet is already closing
  actions[action](target.dataset);
  saveState();
  render();
});

window.addEventListener('hashchange', onRouteChange);

loadState();
onRouteChange();
