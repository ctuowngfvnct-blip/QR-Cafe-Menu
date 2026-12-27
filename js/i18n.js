/* WORDING: every sentence the customer reads, in 6 languages. */

const LANGS = [
  { code: 'vi', flag: '🇻🇳', label: 'Tiếng Việt' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'ko', flag: '🇰🇷', label: '한국어' },
  { code: 'ja', flag: '🇯🇵', label: '日本語' },
  { code: 'zh', flag: '🇨🇳', label: '中文' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
];

const TEXT = {
  /* ---------- browsing ---------- */
  guide: {
    vi: 'Chọn món bạn thích, xong đưa điện thoại này cho cô chủ quán nhé!',
    en: 'Pick what you like, then show this phone to the shop owner.',
    ko: '원하는 메뉴를 고른 뒤, 이 화면을 사장님께 보여주세요.',
    ja: 'お好きなものを選んで、最後にこの画面を店主に見せてください。',
    zh: '选好喜欢的餐点后，请把手机给店主看。',
    fr: 'Choisissez ce qui vous plaît, puis montrez ce téléphone à la propriétaire.',
  },
  chooseLanguage: { vi: 'Chọn ngôn ngữ', en: 'Choose language', ko: '언어 선택', ja: '言語を選択', zh: '选择语言', fr: 'Choisir la langue' },
  notFoundLink: {
    vi: 'Không tìm thấy món bạn muốn?',
    en: "Can't find what you're looking for?",
    ko: '원하는 메뉴가 없나요?',
    ja: 'お探しのものが見つかりませんか？',
    zh: '找不到您想要的？',
    fr: 'Vous ne trouvez pas ce que vous cherchez ?',
  },
  back:  { vi: 'Quay lại', en: 'Back', ko: '뒤로', ja: '戻る', zh: '返回', fr: 'Retour' },
  close: { vi: 'Đóng', en: 'Close', ko: '닫기', ja: '閉じる', zh: '关闭', fr: 'Fermer' },

  /* ---------- the suggested dish (SUGGESTED_ITEM in menu.js) ---------- */
  suggestTitle: {
    vi: 'Ăn sáng với bò né nhé?',
    en: 'Breakfast too? Try bò né',
    ko: '아침 식사로 보네 어때요?',
    ja: '朝ごはんにボーネーはいかが？',
    zh: '早餐来份铁板牛肉（Bò né）？',
    fr: 'Un bò né au petit-déjeuner ?',
  },
  suggestText: {
    vi: 'Bò và trứng áp chảo, dọn ra còn xèo xèo',
    en: 'Beef and eggs, served sizzling in the pan',
    ko: '뜨거운 팬에 지글지글 나오는 소고기와 달걀',
    ja: '熱々の鉄板で出す牛肉と卵',
    zh: '牛肉配鸡蛋，热铁板滋滋上桌',
    fr: 'Bœuf et œufs, servis grésillants dans la poêle',
  },

  /* ---------- options sheet ---------- */
  sugar: { vi: 'Lượng đường', en: 'Sugar level', ko: '당도', ja: '甘さ', zh: '糖度', fr: 'Niveau de sucre' },
  ice:   { vi: 'Lượng đá', en: 'Ice level', ko: '얼음량', ja: '氷の量', zh: '冰量', fr: 'Quantité de glace' },
  milk:  { vi: 'Sữa', en: 'Milk', ko: '우유', ja: 'ミルク', zh: '奶量', fr: 'Lait' },
  serve: { vi: 'Dùng tại quán hay mang đi?', en: 'For here or to go?', ko: '매장 또는 포장', ja: '店内またはお持ち帰り', zh: '堂食还是外带', fr: 'Sur place ou à emporter ?' },
  notes: { vi: 'Yêu cầu thêm (tuỳ chọn)', en: 'Extra requests (optional)', ko: '추가 요청 (선택)', ja: '追加のご要望（任意）', zh: '附加要求（可选）', fr: 'Demandes supplémentaires (facultatif)' },
  qty:   { vi: 'Số lượng', en: 'Quantity', ko: '수량', ja: '数量', zh: '数量', fr: 'Quantité' },

  // The Vietnamese labels are also what the owner reads on the ticket, so each must make sense alone.
  s100: { vi: 'Đường bình thường', en: 'Regular sugar', ko: '보통 당도', ja: '普通の甘さ', zh: '正常糖', fr: 'Sucre normal' },
  s70:  { vi: '70% đường', en: '70%', ko: '70%', ja: '70%', zh: '70%', fr: '70%' },
  s50:  { vi: '50% đường', en: '50%', ko: '50%', ja: '50%', zh: '50%', fr: '50%' },
  s30:  { vi: '30% đường', en: '30%', ko: '30%', ja: '30%', zh: '30%', fr: '30%' },
  s0:   { vi: 'Không đường', en: 'No sugar', ko: '무설탕', ja: '砂糖なし', zh: '无糖', fr: 'Sans sucre' },

  iceRegular: { vi: 'Đá bình thường', en: 'Regular ice', ko: '일반 얼음', ja: '普通の氷', zh: '正常冰', fr: 'Glace normale' },
  iceLess:    { vi: 'Ít đá', en: 'Less ice', ko: '얼음 적게', ja: '氷少なめ', zh: '少冰', fr: 'Peu de glace' },
  iceNone:    { vi: 'Không đá', en: 'No ice', ko: '얼음 없음', ja: '氷なし', zh: '去冰', fr: 'Sans glace' },

  milkRegular: { vi: 'Sữa bình thường', en: 'Regular milk', ko: '보통 우유', ja: '普通のミルク', zh: '正常奶', fr: 'Lait normal' },
  milkLess:    { vi: 'Ít sữa', en: 'Less milk', ko: '우유 적게', ja: 'ミルク少なめ', zh: '少奶', fr: 'Moins de lait' },
  milkMore:    { vi: 'Nhiều sữa', en: 'Extra milk', ko: '우유 많이', ja: 'ミルク多め', zh: '多奶', fr: 'Plus de lait' },

  dineIn:   { vi: 'Dùng tại quán', en: 'For here', ko: '매장에서', ja: '店内で', zh: '堂食', fr: 'Sur place' },
  takeAway: { vi: 'Mang đi', en: 'To go', ko: '포장', ja: 'お持ち帰り', zh: '外带', fr: 'À emporter' },

  iceSide:    { vi: 'Đá để riêng', en: 'Ice on the side', ko: '얼음 따로', ja: '氷は別添え', zh: '冰另外装', fr: 'Glace à part' },
  extraStraw: { vi: 'Thêm ống hút', en: 'Extra straw', ko: '빨대 추가', ja: 'ストロー追加', zh: '加吸管', fr: 'Paille supplémentaire' },
  noStraw:    { vi: 'Không cần ống hút', en: 'No straw needed', ko: '빨대 필요 없음', ja: 'ストロー不要', zh: '不需要吸管', fr: 'Sans paille' },

  /* ---------- cart ---------- */
  addToOrder: { vi: 'Thêm vào đơn', en: 'Add to order', ko: '주문에 추가', ja: '注文に追加', zh: '加入订单', fr: 'Ajouter à la commande' },
  save:       { vi: 'Lưu thay đổi', en: 'Save changes', ko: '변경 저장', ja: '変更を保存', zh: '保存修改', fr: 'Enregistrer' },
  add:        { vi: 'Thêm', en: 'Add', ko: '추가', ja: '追加', zh: '添加', fr: 'Ajouter' },
  viewOrder:  { vi: 'Xem đơn', en: 'View order', ko: '주문 보기', ja: '注文を見る', zh: '查看订单', fr: 'Voir la commande' },
  yourOrder:  { vi: 'Đơn của bạn', en: 'Your order', ko: '주문 내역', ja: 'ご注文内容', zh: '您的订单', fr: 'Votre commande' },
  addMore:    { vi: '+ Thêm món khác', en: '+ Add more items', ko: '+ 메뉴 추가', ja: '+ 追加で注文', zh: '+ 添加更多', fr: '+ Ajouter un article' },
  edit:       { vi: 'Sửa', en: 'Edit', ko: '수정', ja: '編集', zh: '编辑', fr: 'Modifier' },
  remove:     { vi: 'Xoá', en: 'Remove', ko: '삭제', ja: '削除', zh: '删除', fr: 'Retirer' },
  total:      { vi: 'Tổng cộng', en: 'Total', ko: '총액', ja: '合計', zh: '总计', fr: 'Total' },
  finish:     { vi: 'Xong, xem phiếu gọi món', en: 'Done, show my order', ko: '완료, 주문서 보기', ja: '完了、注文票を表示', zh: '完成，显示订单', fr: 'Terminé, voir le ticket' },
  emptyCart: {
    vi: 'Chưa có món nào trong đơn. Quay lại menu để chọn nhé!',
    en: 'Nothing here yet. Go back to the menu to pick something.',
    ko: '아직 담긴 메뉴가 없어요. 메뉴로 돌아가 선택해 주세요.',
    ja: 'まだ何も選んでいません。メニューに戻って選んでください。',
    zh: '还没有添加任何餐点，返回菜单选择吧。',
    fr: 'Aucun article pour le moment. Retournez au menu.',
  },

  /* ---------- ticket ---------- */
  ticketTitle: { vi: 'Phiếu gọi món', en: 'Order ticket', ko: '주문서', ja: 'ご注文票', zh: '订单', fr: 'Commande' },
  handOver: {
    vi: 'Đưa màn hình này cho cô chủ quán nhé! 🙏',
    en: 'Please show this screen to the shop owner 🙏',
    ko: '이 화면을 사장님께 보여주세요 🙏',
    ja: 'この画面を店主に見せてください 🙏',
    zh: '请把这个屏幕给店主看 🙏',
    fr: 'Merci de montrer cet écran à la propriétaire 🙏',
  },
  handOverWhy: {
    vi: 'Đơn chưa được gửi đi đâu cả. Cô xem màn hình này rồi mới làm món cho bạn.',
    en: 'Your order has not been sent. She will prepare it after reading this screen.',
    ko: '주문은 아직 전송되지 않았어요. 사장님이 이 화면을 보고 준비해 주세요.',
    ja: '注文はまだ送信されていません。店主がこの画面を見てから準備します。',
    zh: '订单尚未发送。店主看到这个屏幕后才会开始准备。',
    fr: "Votre commande n'a pas été envoyée. Elle la préparera après avoir lu cet écran.",
  },
  newOrder: { vi: 'Đặt đơn mới', en: 'Start a new order', ko: '새 주문 시작', ja: '新しい注文を始める', zh: '开始新订单', fr: 'Nouvelle commande' },

  /* ---------- item not on the menu ---------- */
  notFoundTitle: { vi: 'Món không có trong menu?', en: 'Not on the menu?', ko: '메뉴에 없나요?', ja: 'メニューにないものですか？', zh: '菜单上没有？', fr: 'Absent du menu ?' },
  notFoundOwner: { vi: 'Khách muốn gọi một món không có trong menu. Cô hỏi khách muốn dùng món gì nhé!' }, // always shown in Vietnamese
  notFoundHint: {
    vi: 'Đưa màn hình này cho cô chủ quán nhé.',
    en: 'This message is in Vietnamese on purpose. Show it to the owner and she will help you.',
    ko: '이 메시지는 일부러 베트남어로 되어 있어요. 사장님께 보여주시면 도와드릴게요.',
    ja: 'このメッセージはあえてベトナム語です。店主に見せてください。',
    zh: '此消息特意用越南语显示，请给店主看，她会帮助您。',
    fr: 'Ce message est volontairement en vietnamien. Montrez-le à la propriétaire, elle vous aidera.',
  },
};

const COUNT_TEXT = {
  vi: n => `${n} món`,
  en: n => `${n} item${n > 1 ? 's' : ''}`,
  ko: n => `${n}개`,
  ja: n => `${n}品`,
  zh: n => `${n}款`,
  fr: n => `${n} article${n > 1 ? 's' : ''}`,
};
