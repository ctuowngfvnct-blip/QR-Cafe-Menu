/* MENU DATA: what the café sells. Edit this file when the menu changes. */

const SHOP = { name: 'na café', phone: '0702762279' };

/* Shown on the home screen in this order. `cover` is a file in images/. */
const CATEGORIES = [
  { id: 'coffee',     vi: 'Cà phê',      en: 'Coffee',       cover: 'cf_den.webp' },
  { id: 'bestseller', vi: 'Bán chạy',    en: 'Best sellers', cover: 'cf_muoi.webp' },
  { id: 'matcha',     vi: 'Matcha',      en: 'Matcha',       cover: 'matcha.webp' },
  { id: 'cacao',      vi: 'Cacao',       en: 'Cacao',        cover: 'cacao_da.webp' },
  { id: 'juice',      vi: 'Nước ép',     en: 'Juice',        cover: 'cam_ep.webp' },
  { id: 'smoothie',   vi: 'Sinh tố',     en: 'Smoothie',     cover: 'sinh_to_bo.webp' },
  { id: 'yogurt',     vi: 'Sữa chua',    en: 'Yogurt',       cover: 'sc_viet_quat.webp' },
  { id: 'all',        vi: 'Tất cả món',  en: 'All items',    cover: 'bac_xiu.webp' },
];

/* What a customer can choose. The `usual` value is preselected, and anything
   else is printed in bold on the ticket. */
const OPTION_GROUPS = {
  sugar: { values: ['s100', 's70', 's50', 's30', 's0'],        usual: 's100' },
  ice:   { values: ['iceRegular', 'iceLess', 'iceNone'],       usual: 'iceRegular' },
  milk:  { values: ['milkLess', 'milkRegular', 'milkMore'],    usual: 'milkRegular' },
  serve: { values: ['dineIn', 'takeAway'],                     usual: 'dineIn' }, // every item has this one
};

/* Which questions an item asks. 'straw' adds the straw requests. */
const ICED      = ['sugar', 'ice', 'straw'];
const ICED_MILK = ['sugar', 'ice', 'milk', 'straw'];

/* price: thousands of VND.   img: a file in images/, or null for the plain cup drawing. */
const ITEMS = [
  { id: 'cf_den',        cat: 'coffee', vi: 'Cà phê đen',               en: 'Black coffee',            price: 18, options: ICED,      img: 'cf_den.webp' },
  { id: 'cf_sua',        cat: 'coffee', vi: 'Cà phê sữa',               en: 'Milk coffee',             price: 20, options: ICED_MILK, img: 'cf_sua.webp', bestseller: true },
  { id: 'cf_muoi',       cat: 'coffee', vi: 'Cà phê muối',              en: 'Salt coffee',             price: 25, options: ICED_MILK, img: 'cf_muoi.webp', bestseller: true },
  { id: 'cf_trung',      cat: 'coffee', vi: 'Cà phê trứng',             en: 'Egg coffee',              price: 25, options: ICED_MILK, img: 'cf_trung.webp', bestseller: true },
  { id: 'cf_sua_tuoi',   cat: 'coffee', vi: 'Cà phê sữa tươi',          en: 'Latte',                   price: 22, options: ICED_MILK, img: 'cf_sua_tuoi.webp' },
  { id: 'cf_sua_thai',   cat: 'coffee', vi: 'Cà phê sữa thái',          en: 'Thai milk coffee',        price: 25, options: ICED_MILK, img: 'cf_sua_thai.webp' },
  { id: 'bac_xiu',       cat: 'coffee', vi: 'Bạc xỉu',                  en: 'Vietnamese milk coffee',  price: 25, options: ICED_MILK, img: 'bac_xiu.webp', bestseller: true },
  { id: 'bac_xiu_muoi',  cat: 'coffee', vi: 'Bạc xỉu muối',             en: 'Salt Vietnamese coffee',  price: 30, options: ICED_MILK, img: 'bac_xiu_muoi.webp' },
  { id: 'bac_xiu_trung', cat: 'coffee', vi: 'Bạc xỉu trứng',            en: 'Egg Vietnamese coffee',   price: 30, options: ICED_MILK, img: 'bac_xiu_trung.webp' },
  { id: 'espresso',      cat: 'coffee', vi: 'Đen không đường không đá', en: 'Espresso',                price: 18, options: [],        img: 'espresso.webp' },
  { id: 'cf_cam',        cat: 'coffee', vi: 'Cà phê cam',               en: 'Orange americano',        price: 30, options: ICED,      img: 'cf_cam.webp' },
  { id: 'ice_americano', cat: 'coffee', vi: 'Ice Americano',            en: 'Ice Americano',           price: 22, options: ICED,      img: 'ice_americano.webp' },

  { id: 'matcha',        cat: 'matcha', vi: 'Matcha latte',             en: 'Matcha latte',            price: 30, options: ICED_MILK, img: 'matcha.webp' },
  { id: 'matcha_muoi',   cat: 'matcha', vi: 'Matcha latte muối',        en: 'Salt matcha latte',       price: 35, options: ICED_MILK, img: 'matcha_muoi.webp', bestseller: true },
  { id: 'matcha_trung',  cat: 'matcha', vi: 'Matcha latte trứng',       en: 'Egg matcha latte',        price: 35, options: ICED_MILK, img: 'matcha_trung.webp' },

  { id: 'cacao_da',      cat: 'cacao', vi: 'Cacao đá',                  en: 'Iced cacao',              price: 25, options: ICED_MILK, img: 'cacao_da.webp' },
  { id: 'cacao_nong',    cat: 'cacao', vi: 'Cacao nóng',                en: 'Hot cacao',               price: 25, options: ['sugar', 'milk'], img: 'cacao_nong.webp' },
  { id: 'cacao_bac_ha',  cat: 'cacao', vi: 'Cacao bạc hà',              en: 'Mint cacao',              price: 27, options: ICED_MILK, img: 'cacao_bac_ha.webp' },
  { id: 'cacao_muoi',    cat: 'cacao', vi: 'Cacao muối',                en: 'Salt cacao',              price: 25, options: ICED_MILK, img: 'cacao_muoi.webp', bestseller: true },
  { id: 'cacao_trung',   cat: 'cacao', vi: 'Cacao trứng',               en: 'Egg cacao',               price: 30, options: ICED_MILK, img: 'cacao_trung.webp' },

  { id: 'oi_ep',         cat: 'juice', vi: 'Ổi ép',                     en: 'Guava juice',             price: 22, options: ICED,      img: 'oi_ep.webp' },
  { id: 'ca_rot_ep',     cat: 'juice', vi: 'Cà rốt ép',                 en: 'Carrot juice',            price: 22, options: ICED,      img: 'ca_rot_ep.webp' },
  { id: 'dua_trai',      cat: 'juice', vi: 'Dừa trái',                  en: 'Whole coconut',           price: 25, options: ['straw'], img: 'dua_trai.webp', bestseller: true },
  { id: 'cam_ep',        cat: 'juice', vi: 'Cam ép',                    en: 'Orange juice',            price: 25, options: ICED,      img: 'cam_ep.webp' },
  { id: 'thom_ep',       cat: 'juice', vi: 'Thơm ép',                   en: 'Pineapple juice',         price: 25, options: ICED,      img: 'thom_ep.webp' },

  { id: 'sinh_to_bo',    cat: 'smoothie', vi: 'Sinh tố bơ',             en: 'Avocado smoothie',        price: 30, options: ICED_MILK, img: 'sinh_to_bo.webp', bestseller: true },
  { id: 'sinh_to_xoai',  cat: 'smoothie', vi: 'Sinh tố xoài',           en: 'Mango smoothie',          price: 30, options: ICED_MILK, img: 'sinh_to_xoai.webp' },
  { id: 'sinh_to_dau',   cat: 'smoothie', vi: 'Sinh tố dâu',            en: 'Strawberry smoothie',     price: 30, options: ICED_MILK, img: 'sinh_to_dau.webp' },

  { id: 'sc_viet_quat',  cat: 'yogurt', vi: 'Sữa chua việt quất',       en: 'Blueberry yogurt',        price: 25, options: ICED_MILK, img: 'sc_viet_quat.webp', bestseller: true },
  { id: 'sc_dau',        cat: 'yogurt', vi: 'Sữa chua dâu',             en: 'Strawberry yogurt',       price: 25, options: ICED_MILK, img: 'sc_dau.webp' },
  { id: 'sc_da',         cat: 'yogurt', vi: 'Sữa chua đá',              en: 'Iced yogurt',             price: 20, options: ICED_MILK, img: null },
  { id: 'sc_hat_dat',    cat: 'yogurt', vi: 'Sữa chua hạt đát',         en: 'Palm seed yogurt',        price: 30, options: ICED_MILK, img: null },

  // TODO: 55 is a placeholder. Confirm the price with the owner before going live.
  { id: 'bo_ne',         cat: 'food', vi: 'Bò né',                      en: 'Sizzling beef & eggs',    price: 55, options: [],        img: 'bo_ne.svg' },
];

/* The one dish suggested on the home screen and in the cart. null = no suggestion.
   Its wording is `suggestTitle` / `suggestText` in i18n.js. */
const SUGGESTED_ITEM = 'bo_ne';

function findItem(id) { return ITEMS.find(item => item.id === id); }

function itemsIn(categoryId) {
  if (categoryId === 'all') return ITEMS;
  if (categoryId === 'bestseller') return ITEMS.filter(item => item.bestseller);
  return ITEMS.filter(item => item.cat === categoryId);
}
