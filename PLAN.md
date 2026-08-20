# PLAN  
  ### 1. Trang chủ danh mục dạng thẻ ảnh (Category Cards)

  • Giao diện trang chủ mặc định (state.view = 'home'):
      • Khi quét mã QR / mở ứng dụng, màn hình đầu tiên hiển thị lưới 2 cột các thẻ danh mục lớn (.cat-grid).
      • Mỗi thẻ danh mục gồm:
          • Ảnh đại diện món tiêu biểu (lấy từ ảnh món đầu tiên có sẵn trong danh mục / fallback SVG).
          • Tên tiếng Việt + tiếng Anh / đa ngôn ngữ (VD: Cà phê / Coffee, Sinh tố / Smoothie).
          • Số lượng món hiển thị theo ngôn ngữ đang chọn (VD: 12 món / 12 items / 12品...).
      • Thêm 2 thẻ đặc biệt theo quyết định trong PLAN.md:
          • Tất cả món (All items - 33 món).
          • Bán chạy (Best sellers - 10 món signature chọn lọc).
      • Thẻ Đồ ăn (Bò né) giữ huy hiệu chấm nổi bật (peek dot).

  ──────
  ### 2. Luồng duyệt danh mục & thanh điều hướng kết hợp

  • Bấm vào 1 thẻ danh mục:
      • Chuyển sang màn hình duyệt món chi tiết của danh mục đó (state.view = 'items').
      • Có nút ← Danh mục (.cat-back-link) ở trên cùng để quay lại trang chủ danh mục bất kỳ lúc nào.
      • Giữ nguyên thanh chip ngang (.cats) ở trên để khách có thể chuyển nhanh giữa các danh mục (Tất cả, Bán chạy, Cà phê, Đồ ăn, Matcha, Cacao, Nước ép, Sinh tố, Sữa chua) mà không phải quay lại trang chủ liên tục.

  ──────
  ### 3. Tương thích toàn diện & Đa ngôn ngữ

  • Giỏ hàng & Cross-sell nudge: Thanh giỏ hàng nổi (.cart-bar) và lời nhắc gợi ý Bò né (.cross-sell-nudge) hoạt động liền mạch ở cả trang chủ và trang danh mục.
  • Đa ngôn ngữ (i18n): Bổ sung bản dịch đầy đủ cho các nút điều hướng, tên danh mục và số lượng món trên cả 6 ngôn ngữ (vi, en, ko, ja, zh, fr).
  • Phiếu đơn hàng tiếng Việt (Order Ticket): Giữ nguyên quy tắc 100% tiếng Việt cho phiếu tóm tắt để cô chủ quán đọc dễ dàng.
  ──────
  ### Các file đã chỉnh sửa:

  • index.html: Cập nhật cấu trúc dữ liệu CATS, ITEMS, T, state, hàm render trang chủ thẻ danh mục, hàm điều hướng và hiển thị danh sách món.
  • styles.css: Bổ sung CSS cho .cat-grid, .cat-card, .cat-nav-row, .cat-back-link theo đúng phong cách giấy in / vintage của quán.
  • README.md: Cập nhật tài liệu mô tả tính năng Visual Category Cards Home Screen & Quick-Browse Flow.

# FEEDBACK

  ### 1. Trang chủ danh mục dạng thẻ ảnh (Category Cards)

      - Bỏ huy hiệu chấm nổi bật (peek dot) của thẻ Đồ ăn (peekdot).
      - Cải thiện tính thẩm mỹ: T muốn mấy món đồ uống ở danh mục nó phải xoá nền ấy, nghĩa là hiện tại m đang cho màu nền sau lớp hình đồ uống là màu be hay màu da gì đó và đóng khung, t muốn đồ uống có cảm giác như xoá nền, là nó lửng lơ vậy ấy không cần đóng khung cứng nhắc quá đâu, có nghĩa là giao diện danh mục phải đồng bộ với giao diện chọn món, phải cùng kích thước để khi ấn chọn một danh mục, nhảy vào giao diện chọn món của danh mục đó sẽ tạo cảm giác mượt mà chứ  không tạo cảm giác khựng do sự khác nhau.

  ──────
  ### 2. Giải quyết giant IMAGES line

      - Hiện tại trong code phần image đang không tối ưu, line 15 is the giant IMAGES line, và nó cũng không linh hoạt, nếu t muốn thêm ảnh mới/bỏ ảnh cũ thì sao, giải quyết phần này bằng folder images riêng hoặc phương án nào đó phù hợp. 

# PLAN 2

  ### 1. Đồng bộ thẩm mỹ thẻ Danh mục (Xoá viền hộp cứng, hiệu ứng lơ lửng cutout & Bỏ peek dot)

  • Xoá đóng khung & nền be của thẻ danh mục:
      • Đã chuyển .cat-card trong styles.css:97-125 sang background: transparent; border: none; box-shadow: none; padding: 0;.
      • Hình ảnh món đại diện trong .cat-card-img giờ đây hiển thị nổi lơ lửng trực tiếp trên nền giấy textured paper với hiệu ứng đổ bóng drop-shadow nhẹ nhàng y hệt như giao diện món ăn (.card).
  • Đồng bộ 1:1 kích thước & bố cục giữa Trang Danh mục và Trang Chọn món:
      • .cat-grid và .grid sử dụng chung thông số lưới (gap: 20px 16px; padding: 14px 18px 20px;).
      • Đường kẻ chia mảnh border-top: 1px solid var(--line) và font chữ tiêu đề / số lượng món được đặt cùng tỷ lệ và vị trí với tên món / giá tiền của thẻ món.
      • Trải nghiệm chuyển cảnh: Khi bấm vào một danh mục, giao diện chuyển mượt mà tự nhiên, không còn cảm giác bị khựng do sự chênh lệch kích thước hay đóng khung.
  • Bỏ chấm nổi bật (peek dot):
      • Đã bỏ thuộc tính peek: true của thẻ Đồ ăn trong mảng CATS tại index.html:27 và dọn sạch các style .peek.

  ──────
  ### 2. Tối ưu hoá & tách toàn bộ ảnh thành thư mục images/ riêng

  • **Tạo thư mục images**:
      • Đã trích xuất toàn bộ 30 ảnh WebP từ dòng const IMAGES khổng lồ thành 30 file ảnh độc lập (e.g. images/cf_den.webp, images/cf_sua.webp, images/matcha.webp,...).
  • Làm sạch index.html:
      • Xoá hoàn toàn dòng base64 dài 500KB khỏi index.html. Dung lượng file index.html giảm từ ~506 KB xuống chỉ còn ~35 KB (giảm 93.5%).
  • Tính linh hoạt cao khi thêm/sửa/xoá ảnh:
      • Trong mảng ITEMS, mỗi món khai báo đường dẫn ảnh trực quan: img: 'images/cf_den.webp'.
      • Hàm itemImgHtml() tự động hỗ trợ: đường dẫn cục bộ (images/...), tên file đơn giản, link ảnh online (http...) hoặc trả về icon SVG nếu img: null (như món Bò né, Sữa chua đá).
      • Khi muốn thêm món/đổi ảnh: Bạn chỉ cần bỏ ảnh mới vào thư mục images/ và gán tên file vào img: 'images/ten_anh.webp'.

# PLAN 3

  ### PROMPT

    - T vừa thêm @indexForIntern.html và @stylesForIntern.css, hãy refactor 2 file này, goal là for dummies. Mình không viết code cho Sếp, mình không viết code cho Senior, mình không viết code cho khách hàng khó tính, mình đang viết code cho một bé sinh viên Intern sao cho bé có khả năng hiểu, bắt kịp tiến độ và dễ dàng đụng tay vào chỉnh sửa những task nhỏ mà không làm hỏng những phần khác (ex: thay đổi ảnh đồ uống, thay đổi nội dung của một thẻ text, etc.), 2 file này sẽ dành cho bé practice và dạn tay chỉnh sửa trước khi bắt đầu giao task ở file gốc.

  ### 1. Cải tiến trong indexForIntern.html

  • Bảng hướng dẫn (Cheat Sheet) ngay đầu file:
      • Hướng dẫn cụ thể 4 task phổ biến nhất bằng tiếng Việt:
          • Task 1: Đổi giá tiền, đổi tên món.
          • Task 2: Đổi ảnh món (chỉ cần thả ảnh vào thư mục images/ và gán tên file).
          • Task 3: Thêm món mới vào menu (có sẵn mẫu cú pháp rõ ràng).
          • Task 4: Sửa câu chữ thông báo, nút bấm trong từ điển 6 ngôn ngữ.

  • Cấu trúc 8 phần tách bạch, tên biến tự giải thích (Self-explanatory):
      • Đổi tên biến sang dạng tường minh: CATEGORIES, MENU_ITEMS, TRANSLATIONS, AppState, formatPrice, getItemById,...
      • Giải thích chi tiết ý nghĩa từng thuộc tính của món: id, cat, vi, en, price, milk, hot, fixed, img.
      • Mỗi hàm xử lý đều có chú thích chức năng, tham số đầu vào và kết quả trả về.

  ──────
  ### 2. Cải tiến trong stylesForIntern.css

  • Làm sạch file CSS (giảm từ 137 KB xuống chỉ còn ~20 KB):
      • Trích xuất chuỗi base64 ảnh giấy sần thành file paper_texture.jpg, loại bỏ chuỗi mã hóa dài ngoằng gây lag trình soạn thảo.
  • Phân chia 11 khối CSS với chỉ dẫn cụ thể (👉 Sửa ở đây nếu muốn...):
      1. Màu sắc & Biến toàn cục (:root)
      2. Cấu trúc khung trang & Nền giấy
      3. Thanh tiêu đề & Nút đổi ngôn ngữ
      4. Banner hướng dẫn kiểu hóa đơn xé
      5. Lưới thẻ danh mục trang chủ
      6. Lưới chọn món & Chip trượt ngang
      7. Bảng tùy chọn món (Đường, Đá, Sữa, Topping)
      8. Thanh giỏ hàng nổi dưới đáy
      9. Màn hình xem lại giỏ hàng
      10. Phiếu đặt món cho chủ quán (Thermal Ticket)
      11. Màn hình không tìm thấy món

  ──────
  │ Giờ đây bé Intern có thể mở trực tiếp indexForIntern.html và stylesForIntern.css để tập sửa thử các task nhỏ (đổi tên, đổi giá, thêm món, đổi màu nút) mà không lo làm hỏng logic của file gốc!
