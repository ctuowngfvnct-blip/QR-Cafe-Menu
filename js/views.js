/* VIEWS: functions that return HTML. They read the state and never change it.
   Taps are declared with data-action="…" and handled in app.js. */

function imageOf(file) { return `<img src="images/${file || 'placeholder.svg'}" alt="">`; }

/* ---------- shared pieces ---------- */
function topBar() {
  const { flag, code } = LANGS.find(lang => lang.code === state.lang);
  return `
    <header class="topbar">
      <a class="logo" href="#/">${SHOP.name}</a>
      <button class="lang-btn" data-action="open-languages" aria-label="${t('chooseLanguage')}">${flag} ${code.toUpperCase()} <span>▾</span></button>
    </header>`;
}

function screenTitle(title, backTo) {
  return `
    <header class="screen-top">
      <a class="round-btn" href="${backTo}" aria-label="${t('back')}">←</a>
      <h1>${title}</h1>
    </header>`;
}

function card({ href, img, title, subtitle, detail }) {
  return `
    <a class="card" href="${href}">
      <div class="card-img">${imageOf(img)}</div>
      <div class="card-body">
        <div class="card-name">${title}</div>
        <div class="card-sub">${subtitle}</div>
        <div class="card-detail">${detail}</div>
      </div>
    </a>`;
}

function notFoundLink() {
  return `<a class="notfound-link" href="#/not-found">${t('notFoundLink')}</a>`;
}

/* The bò né line. On home it opens the options; in the cart it adds in one tap. */
function suggestion(place) {
  const item = suggestedItem();
  if (!item) return '';
  const inside = `
    <span class="suggest-img">${imageOf(item.img)}</span>
    <span class="suggest-body">
      <span class="suggest-title">${t('suggestTitle')}</span>
      <span class="suggest-text">${t('suggestText')}</span>
    </span>`;
  if (place === 'home') {
    return `
      <a class="suggest" href="#/home/${item.id}">${inside}
        <span class="suggest-price">${priceText(item.price)} →</span>
      </a>`;
  }
  return `
    <div class="suggest">${inside}
      <button class="suggest-add" data-action="add-suggestion">+ ${t('add')}<br>${priceText(item.price)}</button>
    </div>`;
}

/* ---------- screens ---------- */
function homeView() {
  return `
    ${topBar()}
    <p class="guide"><span class="guide-icon">📱</span>${t('guide')}</p>
    ${suggestion('home')}
    <div class="grid">
      ${CATEGORIES.map(category => card({
        href: `#/${category.id}`,
        img: category.cover,
        title: category.vi,
        subtitle: category.en,
        detail: countText(itemsIn(category.id).length),
      })).join('')}
    </div>
    ${notFoundLink()}`;
}

function categoryView(categoryId) {
  return `
    ${topBar()}
    <nav class="category-bar">
      <a class="round-btn" href="#/" aria-label="${t('back')}">←</a>
      <div class="chips">
        ${CATEGORIES.map(({ id, vi, en }) => `
          <a class="chip ${id === categoryId ? 'active' : ''}" href="#/${id}">${vi}${vi === en ? '' : ` <span>/ ${en}</span>`}</a>`).join('')}
      </div>
    </nav>
    <div class="grid">
      ${itemsIn(categoryId).map(item => card({
        href: `#/${categoryId}/${item.id}`,
        img: item.img,
        title: item.vi,
        subtitle: item.en,
        detail: priceText(item.price),
      })).join('')}
    </div>
    ${notFoundLink()}`;
}

function cartView() {
  if (!state.cart.length) {
    return `${screenTitle(t('yourOrder'), '#/')}<p class="empty-cart">${t('emptyCart')}</p>`;
  }
  return `
    ${screenTitle(t('yourOrder'), '#/')}
    ${state.cart.map(cartLine).join('')}
    ${suggestion('cart')}
    <a class="add-more" href="#/">${t('addMore')}</a>
    <footer class="cart-footer">
      <div class="total-row"><span>${t('total')}</span><span>${priceText(cartTotal())}</span></div>
      <a class="primary-btn" href="#/ticket">${t('finish')}</a>
    </footer>`;
}

function cartLine(line) {
  const item = findItem(line.itemId);
  const choices = [...groupsFor(item).map(group => line[group]), ...line.notes];
  return `
    <div class="line">
      <div class="line-img">${imageOf(item.img)}</div>
      <div class="line-body">
        <div class="line-name">${line.qty}× ${item.vi}</div>
        <div class="line-opts">${choices.map(key => t(key)).join(' · ')}</div>
        <div class="line-bottom">
          <span class="line-price">${priceText(lineTotal(line))}</span>
          <a class="line-action" href="#/cart/${line.uid}">${t('edit')}</a>
          <button class="line-action" data-action="remove-line" data-uid="${line.uid}">${t('remove')}</button>
        </div>
      </div>
    </div>`;
}

/* The instructions are in the customer's language; the ticket itself is always Vietnamese. */
function ticketView() {
  const time = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  return `
    ${screenTitle(t('ticketTitle'), '#/cart')}
    <div class="ticket-wrap">
      <div class="hand-over">
        <strong>${t('handOver')}</strong>
        <p>${t('handOverWhy')}</p>
      </div>
      <section class="ticket" lang="vi">
        <header class="ticket-head">
          <div class="ticket-shop">${SHOP.name}</div>
          <div class="ticket-sub">${time} · ${SHOP.phone}</div>
        </header>
        ${state.cart.map(ticketLine).join('')}
        <div class="ticket-total"><span>${t('total', 'vi')}</span><span>${priceText(cartTotal())}</span></div>
      </section>
      <button class="new-order-btn" data-action="new-order">${t('newOrder')}</button>
    </div>`;
}

function ticketLine(line) {
  const item = findItem(line.itemId);
  const choices = groupsFor(item).map(group => {
    const label = t(line[group], 'vi');
    return line[group] === OPTION_GROUPS[group].usual ? label : `<strong>${label}</strong>`;
  });
  const notes = line.notes.map(note => `<strong>${t(note, 'vi')}</strong>`);
  return `
    <div class="ticket-line">
      <div class="ticket-img">${imageOf(item.img)}</div>
      <div class="ticket-body">
        <div class="ticket-row">
          <span><span class="ticket-qty">${line.qty}×</span> ${item.vi}</span>
          <span class="ticket-price">${priceText(lineTotal(line))}</span>
        </div>
        <div class="ticket-opts">${[...choices, ...notes].join(' · ')}</div>
      </div>
    </div>`;
}

function notFoundView() {
  return `
    ${screenTitle(t('notFoundTitle'), '#/')}
    <div class="notfound">
      <div class="notfound-icon">🙋</div>
      <p class="notfound-msg" lang="vi">${t('notFoundOwner', 'vi')}</p>
      <p class="notfound-hint">${t('notFoundHint')}</p>
    </div>`;
}

/* ---------- floating bar and sheets ---------- */
function cartBarView() {
  return `
    <a class="cart-bar" href="#/cart">
      <span><small>${countText(cartCount())}</small><strong>${priceText(cartTotal())}</strong></span>
      <span class="cart-bar-btn">${t('viewOrder')}</span>
    </a>`;
}

function itemSheetView(line) {
  const item = findItem(line.itemId);
  const notes = notesFor(line);

  const button = (key, selected, attributes) =>
    `<button class="option ${selected ? 'selected' : ''}" aria-pressed="${selected}" ${attributes}>${t(key)}</button>`;

  const section = (label, content) =>
    `<div class="option-group"><div class="option-label">${t(label)}</div><div class="options">${content}</div></div>`;

  return `
    <button class="sheet-close" data-action="close-overlay" aria-label="${t('close')}">×</button>
    <div class="sheet-header">
      <div class="sheet-img">${imageOf(item.img)}</div>
      <div>
        <h2>${item.vi}</h2>
        <div class="card-sub">${item.en}</div>
        <div class="card-detail">${priceText(item.price)}</div>
      </div>
    </div>
    ${groupsFor(item).map(group => section(group, OPTION_GROUPS[group].values.map(value =>
      button(value, line[group] === value, `data-action="choose" data-group="${group}" data-value="${value}"`)).join(''))).join('')}
    ${notes.length ? section('notes', notes.map(note =>
      button(note, line.notes.includes(note), `data-action="toggle-note" data-note="${note}"`)).join('')) : ''}
    ${section('qty', `
      <button class="round-btn" data-action="change-qty" data-by="-1" aria-label="−1">−</button>
      <span class="qty">${line.qty}</span>
      <button class="round-btn" data-action="change-qty" data-by="1" aria-label="+1">+</button>`)}
    <div class="sheet-footer">
      <button class="primary-btn" data-action="save-line">
        <span>${t(line.uid ? 'save' : 'addToOrder')}</span><span>${priceText(lineTotal(line))}</span>
      </button>
    </div>`;
}

function langSheetView() {
  return `
    <button class="sheet-close" data-action="close-overlay" aria-label="${t('close')}">×</button>
    <h2>${t('chooseLanguage')}</h2>
    <div class="lang-grid">
      ${LANGS.map(({ code, flag, label }) => `
        <button class="lang-opt ${code === state.lang ? 'active' : ''}" data-action="set-language" data-lang="${code}">${flag} ${label}</button>`).join('')}
    </div>`;
}
