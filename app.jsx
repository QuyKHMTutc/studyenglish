import React, { useState, useEffect } from 'react';
import { Check, X, Trophy, RefreshCw, BookOpen, Star, ArrowRight, RotateCcw, Sparkles, Plus, Loader2, Volume2, Home } from 'lucide-react';

// API Key cho Gemini (Môi trường runtime sẽ tự cung cấp key này)
const apiKey = ""; 

// Dữ liệu từ vựng ban đầu
const INITIAL_DATA = [
  { word: "new", type: "(adj)", meaning: "mới" },
  { word: "company", type: "(n)", meaning: "công ty" },
  { word: "Mr.", type: "(n)", meaning: "ông" },
  { word: "year", type: "(n)", meaning: "năm" },
  { word: "service", type: "(n)", meaning: "dịch vụ" },
  { word: "please", type: "(adv)", meaning: "vui lòng" },
  { word: "customer", type: "(n)", meaning: "khách hàng" },
  { word: "work", type: "(v/n)", meaning: "làm việc / công việc" },
  { word: "email", type: "(n)", meaning: "thư điện tử" },
  { word: "Ms.", type: "(n)", meaning: "bà" },
  { word: "make", type: "(v)", meaning: "làm" },
  { word: "more", type: "(adj)", meaning: "thêm / nhiều hơn" },
  { word: "time", type: "(n)", meaning: "thời gian / thời điểm" },
  { word: "product", type: "(n)", meaning: "sản phẩm" },
  { word: "business", type: "(n)", meaning: "kinh doanh / doanh nghiệp" },
  { word: "day", type: "(n)", meaning: "ngày" },
  { word: "employee", type: "(n)", meaning: "nhân viên" },
  { word: "use", type: "(v)", meaning: "sử dụng" },
  { word: "information", type: "(n)", meaning: "thông tin" },
  { word: "member", type: "(n)", meaning: "thành viên" },
  { word: "order", type: "(n/v)", meaning: "đơn hàng / đặt hàng" },
  { word: "letter", type: "(n)", meaning: "lá thư" },
  { word: "provide", type: "(v)", meaning: "cung cấp" },
  { word: "date", type: "(n)", meaning: "ngày" },
  { word: "receive", type: "(v)", meaning: "nhận" },
  { word: "office", type: "(n)", meaning: "văn phòng" },
  { word: "manage", type: "(v)", meaning: "quản lý" },
  { word: "month", type: "(n)", meaning: "tháng" },
  { word: "most", type: "(adv/adj)", meaning: "nhiều nhất / hầu hết" },
  { word: "also", type: "(adv)", meaning: "cũng" },
  { word: "hotel", type: "(n)", meaning: "khách sạn" },
  { word: "include", type: "(v)", meaning: "bao gồm" },
  { word: "than", type: "(conj)", meaning: "so với" },
  { word: "only", type: "(adv)", meaning: "chỉ" },
  { word: "price", type: "(n)", meaning: "giá" },
  { word: "purchase", type: "(v/n)", meaning: "mua" },
  { word: "other", type: "(adj)", meaning: "khác" },
  { word: "week", type: "(n)", meaning: "tuần" },
  { word: "thank", type: "(v)", meaning: "cám ơn" },
  { word: "send", type: "(v)", meaning: "gửi" },
  { word: "plan", type: "(n/v)", meaning: "kế hoạch / lên kế hoạch" },
  { word: "open", type: "(v/adj)", meaning: "mở" },
  { word: "contact", type: "(v/n)", meaning: "liên lạc" },
  { word: "change", type: "(v/n)", meaning: "thay đổi" },
  { word: "add", type: "(v)", meaning: "thêm" },
  { word: "store", type: "(n)", meaning: "cửa hàng" },
  { word: "article", type: "(n)", meaning: "bài báo" },
  { word: "call", type: "(v)", meaning: "gọi" },
  { word: "schedule", type: "(n/v)", meaning: "lịch trình / lên lịch" },
  { word: "event", type: "(n)", meaning: "sự kiện" },
  { word: "first", type: "(adj)", meaning: "đầu tiên / thứ nhất" },
  { word: "center", type: "(n)", meaning: "trung tâm" },
  { word: "free", type: "(adj)", meaning: "miễn phí / tự do" },
  { word: "ask", type: "(v)", meaning: "hỏi / yêu cầu" },
  { word: "like", type: "(v)", meaning: "thích" },
  { word: "next", type: "(adj)", meaning: "tiếp theo" },
  { word: "request", type: "(n/v)", meaning: "yêu cầu" },
  { word: "job", type: "(n)", meaning: "việc làm / công việc" },
  { word: "before", type: "(prep)", meaning: "trước" },
  { word: "department", type: "(n)", meaning: "bộ phận" },
  { word: "after", type: "(prep)", meaning: "sau" },
  { word: "design", type: "(v/n)", meaning: "thiết kế" },
  { word: "city", type: "(n)", meaning: "thành phố" },
  { word: "number", type: "(n)", meaning: "số / số lượng" },
  { word: "high", type: "(adj)", meaning: "cao" },
  { word: "need", type: "(v)", meaning: "cần" },
  { word: "conference", type: "(n)", meaning: "hội nghị" },
  { word: "know", type: "(v)", meaning: "biết" },
  { word: "meeting", type: "(n)", meaning: "cuộc họp" },
  { word: "give", type: "(v)", meaning: "đưa / đưa ra" },
  { word: "special", type: "(adj)", meaning: "đặc biệt" },
  { word: "staff", type: "(n)", meaning: "nhân viên" },
  { word: "room", type: "(n)", meaning: "phòng" },
  { word: "announce", type: "(v)", meaning: "thông báo" },
  { word: "website", type: "(n)", meaning: "trang web" },
  { word: "write", type: "(v)", meaning: "viết" },
  { word: "visit", type: "(v/n)", meaning: "ghé thăm / chuyến đi" },
  { word: "hour", type: "(n)", meaning: "giờ" },
  { word: "require", type: "(v)", meaning: "yêu cầu" },
  { word: "help", type: "(v)", meaning: "giúp đỡ" },
  { word: "because", type: "(conj)", meaning: "bởi vì" },
  { word: "increase", type: "(v/n)", meaning: "tăng" },
  { word: "people", type: "(n)", meaning: "người" },
  { word: "find", type: "(v)", meaning: "tìm thấy / cảm thấy" },
  { word: "complete", type: "(v/adj)", meaning: "hoàn thành / hoàn chỉnh" },
  { word: "attend", type: "(v)", meaning: "tham dự" },
  { word: "program", type: "(n)", meaning: "chương trình" },
  { word: "book", type: "(n)", meaning: "sách" },
  { word: "according to", type: "(prep)", meaning: "theo như" },
  { word: "many", type: "(adj)", meaning: "nhiều" },
  { word: "food", type: "(n)", meaning: "đồ ăn / thực phẩm" },
  { word: "travel", type: "(v/n)", meaning: "đi lại / du lịch" },
  { word: "last", type: "(adj)", meaning: "vừa qua / trước" },
  { word: "current", type: "(adj)", meaning: "hiện tại" },
  { word: "project", type: "(n)", meaning: "dự án" },
  { word: "report", type: "(n/v)", meaning: "báo cáo" },
  { word: "form", type: "(n)", meaning: "mẫu (đơn)" },
  { word: "follow", type: "(v)", meaning: "theo sau / làm theo" },
  { word: "area", type: "(n)", meaning: "khu vực" },
  { word: "during", type: "(prep)", meaning: "trong suốt" },
  { word: "experience", type: "(n)", meaning: "kinh nghiệm" },
  { word: "notice", type: "(n/v)", meaning: "chú ý / thông báo" },
  { word: "team", type: "(n)", meaning: "đội / nhóm" },
  { word: "pay", type: "(v)", meaning: "chi trả" },
  { word: "cost", type: "(n)", meaning: "chi phí" },
  { word: "march", type: "(n)", meaning: "tháng Ba" },
  { word: "computer", type: "(n)", meaning: "máy tính" },
  { word: "come", type: "(v)", meaning: "đến" },
  { word: "very", type: "(adv)", meaning: "rất" },
  { word: "june", type: "(n)", meaning: "tháng Sáu" },
  { word: "see", type: "(v)", meaning: "xem / thấy" },
  { word: "problem", type: "(n)", meaning: "vấn đề" },
  { word: "deliver", type: "(v)", meaning: "giao (hàng...)" },
  { word: "each", type: "(adj)", meaning: "mỗi" },
  { word: "want", type: "(v)", meaning: "muốn" },
  { word: "start", type: "(v)", meaning: "bắt đầu" },
  { word: "submit", type: "(v)", meaning: "nộp" },
  { word: "large", type: "(adj)", meaning: "lớn" },
  { word: "home", type: "(n)", meaning: "nhà" },
  { word: "say", type: "(v)", meaning: "nói" },
  { word: "hope", type: "(v)", meaning: "hy vọng" },
  { word: "there is", type: "(phrase)", meaning: "có" },
  { word: "where", type: "(adv)", meaning: "nơi nào / nơi mà" },
  { word: "card", type: "(n)", meaning: "thẻ" },
  { word: "register", type: "(v)", meaning: "đăng ký" },
  { word: "expect", type: "(v)", meaning: "trông đợi" },
  { word: "able", type: "(adj)", meaning: "có thể" },
  { word: "best", type: "(adj)", meaning: "tốt nhất" },
  { word: "ticket", type: "(n)", meaning: "vé" },
  { word: "develop", type: "(v)", meaning: "phát triển" },
  { word: "now", type: "(adv)", meaning: "bây giờ" },
  { word: "august", type: "(n)", meaning: "tháng Tám" },
  { word: "director", type: "(n)", meaning: "giám đốc" },
  { word: "april", type: "(n)", meaning: "tháng Tư" },
  { word: "get", type: "(v)", meaning: "có được / lấy" },
  { word: "name", type: "(n)", meaning: "tên" },
  { word: "question", type: "(n)", meaning: "câu hỏi" },
  { word: "july", type: "(n)", meaning: "tháng Bảy" },
  { word: "much", type: "(adj)", meaning: "nhiều" },
  { word: "take", type: "(v)", meaning: "lấy / mang" },
  { word: "ship", type: "(v)", meaning: "giao (hàng)" },
  { word: "begin", type: "(v)", meaning: "bắt đầu" },
  { word: "research", type: "(n/v)", meaning: "nghiên cứu" },
  { word: "advertise", type: "(v)", meaning: "quảng cáo" },
  { word: "charge", type: "(n/v)", meaning: "phí / tính phí" },
  { word: "long", type: "(adj)", meaning: "dài / lâu" },
  { word: "return", type: "(v)", meaning: "trả lại / trở lại" },
  { word: "hold", type: "(v)", meaning: "tổ chức" },
  { word: "while", type: "(conj)", meaning: "trong khi" },
  { word: "review", type: "(v/n)", meaning: "xem lại / đánh giá" },
  { word: "every", type: "(adj)", meaning: "mỗi" },
  { word: "mention", type: "(v)", meaning: "đề cập" },
  { word: "system", type: "(n)", meaning: "hệ thống" },
  { word: "class", type: "(n)", meaning: "lớp học" },
  { word: "into", type: "(prep)", meaning: "vào trong" },
  { word: "training", type: "(n)", meaning: "đào tạo / huấn luyện" },
  { word: "group", type: "(n)", meaning: "nhóm" },
  { word: "restaurant", type: "(n)", meaning: "nhà hàng" },
  { word: "health", type: "(n)", meaning: "sức khỏe" },
  { word: "full", type: "(adj)", meaning: "đầy đủ / toàn bộ" },
  { word: "main", type: "(adj)", meaning: "chính / chủ yếu" },
  { word: "part", type: "(n)", meaning: "phần" },
  { word: "read", type: "(v)", meaning: "đọc" },
  { word: "construction", type: "(n)", meaning: "xây dựng" },
  { word: "international", type: "(adj)", meaning: "quốc tế" },
  { word: "success", type: "(n)", meaning: "sự thành công" },
  { word: "contract", type: "(n)", meaning: "hợp đồng" },
  { word: "fee", type: "(n)", meaning: "khoản phí" },
  { word: "quality", type: "(n)", meaning: "chất lượng" },
  { word: "client", type: "(n)", meaning: "khách hàng" },
  { word: "university", type: "(n)", meaning: "trường đại học" },
  { word: "close", type: "(adj/v)", meaning: "gần / gần gũi / đóng" },
  { word: "within", type: "(prep)", meaning: "trong vòng" },
  { word: "repair", type: "(v/n)", meaning: "sửa chữa" },
  { word: "september", type: "(n)", meaning: "tháng Chín" },
  { word: "end", type: "(n/v)", meaning: "kết thúc / cuối" },
  { word: "participate", type: "(v)", meaning: "tham gia" },
  { word: "interview", type: "(n/v)", meaning: "buổi phỏng vấn" },
  { word: "building", type: "(n)", meaning: "tòa nhà" },
  { word: "however", type: "(adv)", meaning: "tuy nhiên" },
  { word: "student", type: "(n)", meaning: "sinh viên" },
  { word: "list", type: "(n/v)", meaning: "danh sách / liệt kê" },
  { word: "publish", type: "(v)", meaning: "xuất bản" },
  { word: "result", type: "(n)", meaning: "kết quả" },
  { word: "arrive", type: "(v)", meaning: "đến" },
  { word: "both", type: "(det/pron)", meaning: "cả hai" },
  { word: "confirm", type: "(v)", meaning: "xác nhận" },
  { word: "until", type: "(prep)", meaning: "cho đến khi" },
  { word: "inform", type: "(v)", meaning: "thông báo cho" },
  { word: "technology", type: "(n)", meaning: "công nghệ" },
  { word: "monday", type: "(n)", meaning: "thứ Hai" },
  { word: "discuss", type: "(v)", meaning: "bàn bạc / thảo luận" },
  { word: "just", type: "(adv)", meaning: "chỉ / vừa mới" },
  { word: "october", type: "(n)", meaning: "tháng Mười" },
  { word: "good", type: "(adj)", meaning: "tốt" },
  { word: "car", type: "(n)", meaning: "xe hơi" },
  { word: "let", type: "(v)", meaning: "cho / để" },
  { word: "street", type: "(n)", meaning: "đường" },
  { word: "hire", type: "(v)", meaning: "thuê" },
  { word: "copy", type: "(n/v)", meaning: "bản sao / sao chép" },
  { word: "few", type: "(adj)", meaning: "ít / vài" },
  { word: "important", type: "(adj)", meaning: "quan trọng" },
  { word: "small", type: "(adj)", meaning: "nhỏ" },
  { word: "magazine", type: "(n)", meaning: "tạp chí" },
  { word: "art", type: "(n)", meaning: "nghệ thuật" },
  { word: "address", type: "(n)", meaning: "địa chỉ" },
  { word: "sell", type: "(v)", meaning: "bán" },
  { word: "consider", type: "(v)", meaning: "xem xét" },
  { word: "meet", type: "(v)", meaning: "gặp" },
  { word: "water", type: "(n)", meaning: "nước" },
  { word: "world", type: "(n)", meaning: "thế giới" },
  { word: "apply", type: "(v)", meaning: "nộp đơn xin" },
  { word: "equipment", type: "(n)", meaning: "thiết bị" },
  { word: "trip", type: "(n)", meaning: "chuyến đi" },
  { word: "account", type: "(n)", meaning: "tài khoản" },
  { word: "great", type: "(adj)", meaning: "tuyệt vời / rất lớn" },
  { word: "opportunity", type: "(n)", meaning: "cơ hội" },
  { word: "guest", type: "(n)", meaning: "khách" },
  { word: "meaning", type: "(n)", meaning: "ý nghĩa" },
  { word: "note", type: "(n/v)", meaning: "chú ý / ghi chú" },
  { word: "photograph", type: "(n)", meaning: "bức ảnh" },
  { word: "skill", type: "(n)", meaning: "kỹ năng" },
  { word: "benefit", type: "(n/v)", meaning: "lợi ích / có lợi" },
  { word: "rent", type: "(v/n)", meaning: "thuê" },
  { word: "flight", type: "(n)", meaning: "chuyến bay" },
  { word: "president", type: "(n)", meaning: "chủ tịch" },
  { word: "airport", type: "(n)", meaning: "sân bay" },
  { word: "accept", type: "(v)", meaning: "chấp nhận" },
  { word: "january", type: "(n)", meaning: "tháng Một" },
  { word: "improve", type: "(v)", meaning: "cải thiện" },
  { word: "february", type: "(n)", meaning: "tháng Hai" },
  { word: "allow", type: "(v)", meaning: "cho phép" },
  { word: "support", type: "(v/n)", meaning: "hỗ trợ / ủng hộ" },
  { word: "bring", type: "(v)", meaning: "mang" },
  { word: "friday", type: "(n)", meaning: "thứ Sáu" },
  { word: "become", type: "(v)", meaning: "trở nên" },
  { word: "policy", type: "(n)", meaning: "chính sách" },
  { word: "convenient", type: "(adj)", meaning: "tiện lợi" },
  { word: "museum", type: "(n)", meaning: "bảo tàng" },
  { word: "december", type: "(n)", meaning: "tháng Mười Hai" },
  { word: "tour", type: "(n)", meaning: "chuyến tham quan / du lịch" },
  { word: "sure", type: "(adj)", meaning: "chắc chắn / đảm bảo" },
  { word: "choose", type: "(v)", meaning: "chọn" },
  { word: "environment", type: "(n)", meaning: "môi trường" },
  { word: "win", type: "(v)", meaning: "chiến thắng" },
  { word: "november", type: "(n)", meaning: "tháng Mười Một" },
  { word: "clean", type: "(adj/v)", meaning: "sạch / làm sạch" },
  { word: "buy", type: "(v)", meaning: "mua" },
  { word: "between", type: "(prep)", meaning: "giữa" },
  { word: "park", type: "(n)", meaning: "công viên" },
  { word: "bank", type: "(n)", meaning: "ngân hàng" },
  { word: "different", type: "(adj)", meaning: "khác" },
  { word: "look forward", type: "(v)", meaning: "trông đợi" },
  { word: "space", type: "(n)", meaning: "không gian / chỗ" },
  { word: "build", type: "(v)", meaning: "xây dựng" },
  { word: "in order to", type: "(phrase)", meaning: "để (làm gì đó)" },
  { word: "electronic", type: "(adj)", meaning: "điện tử" },
  { word: "saturday", type: "(n)", meaning: "thứ Bảy" },
  { word: "country", type: "(n)", meaning: "đất nước" },
  { word: "personal", type: "(adj)", meaning: "cá nhân" },
  { word: "reduce", type: "(v)", meaning: "giảm" },
  { word: "money", type: "(n)", meaning: "tiền" },
  { word: "create", type: "(v)", meaning: "tạo ra" },
  { word: "final", type: "(adj)", meaning: "cuối cùng" },
  { word: "introduce", type: "(v)", meaning: "giới thiệu" },
  { word: "percent", type: "(n)", meaning: "phần trăm" },
  { word: "expand", type: "(v)", meaning: "mở rộng" },
  { word: "worker", type: "(n)", meaning: "công nhân / nhân viên" },
  { word: "future", type: "(n)", meaning: "tương lai" },
  { word: "again", type: "(adv)", meaning: "một lần nữa / lại" },
  { word: "serve", type: "(v)", meaning: "phục vụ" },
  { word: "move", type: "(v)", meaning: "di chuyển / di dời" },
  { word: "true", type: "(adj)", meaning: "đúng / thật sự" },
  { word: "family", type: "(n)", meaning: "gia đình" },
  { word: "past", type: "(n/adj)", meaning: "qua / quá khứ" },
  { word: "professional", type: "(adj/n)", meaning: "chuyên nghiệp" },
  { word: "low", type: "(adj)", meaning: "thấp" },
  { word: "parking", type: "(n)", meaning: "đỗ xe" },
  { word: "show", type: "(v)", meaning: "cho thấy" },
  { word: "early", type: "(adj/adv)", meaning: "sớm" },
  { word: "enjoy", type: "(v)", meaning: "tận hưởng / thích" },
  { word: "print", type: "(v)", meaning: "in" },
  { word: "although", type: "(conj)", meaning: "mặc dù" },
  { word: "today", type: "(n/adv)", meaning: "hôm nay" },
  { word: "seminar", type: "(n)", meaning: "hội thảo" },
  { word: "document", type: "(n)", meaning: "tài liệu" },
  { word: "regular", type: "(adj)", meaning: "thường xuyên / thường" },
  { word: "place", type: "(n)", meaning: "nơi / chỗ" },
  { word: "safe", type: "(adj)", meaning: "an toàn" },
  { word: "soon", type: "(adv)", meaning: "sớm" },
  { word: "children", type: "(n)", meaning: "trẻ em" },
  { word: "back", type: "(adv/n)", meaning: "lại / trở lại / phía sau" },
  { word: "school", type: "(n)", meaning: "trường học" },
  { word: "think", type: "(v)", meaning: "nghĩ" },
  { word: "invest", type: "(v)", meaning: "đầu tư" },
  { word: "limit", type: "(n/v)", meaning: "giới hạn" },
  { word: "house", type: "(n)", meaning: "nhà" },
  { word: "over", type: "(prep)", meaning: "hơn" },
  { word: "care", type: "(n/v)", meaning: "chăm sóc / quan tâm" },
  { word: "minute", type: "(n)", meaning: "phút" },
  { word: "keep", type: "(v)", meaning: "giữ" },
  { word: "sales", type: "(n)", meaning: "doanh thu" },
  { word: "since", type: "(prep/conj)", meaning: "từ khi" },
  { word: "compete", type: "(v)", meaning: "cạnh tranh" },
  { word: "total", type: "(adj/n)", meaning: "tổng cộng" },
  { word: "near", type: "(adj/prep)", meaning: "gần" },
  { word: "produce", type: "(v)", meaning: "sản xuất / tạo ra" },
  { word: "around", type: "(prep)", meaning: "xung quanh / khoảng" },
  { word: "bill", type: "(n)", meaning: "hóa đơn" },
  { word: "attach", type: "(v)", meaning: "đính kèm" },
  { word: "prepare", type: "(v)", meaning: "chuẩn bị" },
  { word: "software", type: "(n)", meaning: "phần mềm" },
  { word: "human", type: "(n/adj)", meaning: "người" },
  { word: "encourage", type: "(v)", meaning: "khuyến khích" },
  { word: "hear", type: "(v)", meaning: "nghe" },
  { word: "decide", type: "(v)", meaning: "quyết định" },
  { word: "join", type: "(v)", meaning: "gia nhập" },
  { word: "there", type: "(adv)", meaning: "ở đó" },
  { word: "select", type: "(v)", meaning: "chọn" },
  { word: "history", type: "(n)", meaning: "lịch sử" },
  { word: "summer", type: "(n)", meaning: "mùa hè" },
  { word: "stay", type: "(v)", meaning: "ở" },
  { word: "check", type: "(v)", meaning: "kiểm tra / xem" },
  { word: "ago", type: "(adv)", meaning: "trước đây" },
  { word: "same", type: "(adj)", meaning: "cùng / giống nhau" },
  { word: "learn", type: "(v)", meaning: "học" },
  { word: "continue", type: "(v)", meaning: "tiếp tục" },
  { word: "still", type: "(adv)", meaning: "vẫn" },
  { word: "telephone", type: "(n)", meaning: "điện thoại" },
  { word: "nation", type: "(n)", meaning: "quốc gia" },
  { word: "arrange", type: "(v)", meaning: "sắp xếp" },
  { word: "news", type: "(n)", meaning: "tin tức" },
  { word: "bus", type: "(n)", meaning: "xe buýt" },
  { word: "under", type: "(prep)", meaning: "dưới" },
  { word: "page", type: "(n)", meaning: "trang" },
  { word: "invite", type: "(v)", meaning: "mời" },
  { word: "thursday", type: "(n)", meaning: "thứ Năm" },
  { word: "feel", type: "(v)", meaning: "cảm thấy" },
  { word: "message", type: "(n)", meaning: "tin nhắn" },
  { word: "night", type: "(n)", meaning: "đêm" },
  { word: "second", type: "(n/adj)", meaning: "thứ hai" },
  { word: "theater", type: "(n)", meaning: "nhà hát / rạp phim" },
  { word: "tell", type: "(v)", meaning: "nói" },
  { word: "old", type: "(adj)", meaning: "cũ / lớn tuổi" },
  { word: "necessary", type: "(adj)", meaning: "cần thiết" },
  { word: "amount", type: "(n)", meaning: "số lượng / khoản (tiền...)" },
  { word: "presentation", type: "(n)", meaning: "buổi thuyết trình" },
  { word: "library", type: "(n)", meaning: "thư viện" },
  { word: "government", type: "(n)", meaning: "chính phủ" },
  { word: "club", type: "(n)", meaning: "câu lạc bộ" },
  { word: "road", type: "(n)", meaning: "đường" },
  { word: "economy", type: "(n)", meaning: "kinh tế" },
  { word: "way", type: "(n)", meaning: "cách / đường" },
  { word: "floor", type: "(n)", meaning: "tầng / sàn nhà" },
  { word: "monthly", type: "(adj/adv)", meaning: "hàng tháng" },
  { word: "sunday", type: "(n)", meaning: "Chủ Nhật" },
  { word: "here", type: "(adv)", meaning: "ở đây" },
  { word: "organization", type: "(n)", meaning: "tổ chức" },
  { word: "better", type: "(adj)", meaning: "tốt hơn" },
  { word: "shop", type: "(n)", meaning: "cửa hàng" },
  { word: "shopping", type: "(n)", meaning: "mua sắm" },
  { word: "level", type: "(n)", meaning: "mức độ / cấp độ" },
  { word: "excellent", type: "(adj)", meaning: "tuyệt vời" },
  { word: "vehicle", type: "(n)", meaning: "xe" },
  { word: "idea", type: "(n)", meaning: "ý tưởng" },
  { word: "less", type: "(adj/adv)", meaning: "ít hơn" },
  { word: "later", type: "(adv)", meaning: "sau đó / trễ hơn" },
  { word: "always", type: "(adv)", meaning: "luôn luôn" },
  { word: "machine", type: "(n)", meaning: "máy" },
  { word: "describe", type: "(v)", meaning: "mô tả" },
  { word: "morning", type: "(n)", meaning: "buổi sáng" },
  { word: "immediately", type: "(adv)", meaning: "ngay lập tức" },
  { word: "install", type: "(v)", meaning: "lắp đặt / cài đặt" },
  { word: "live", type: "(v)", meaning: "sống" },
  { word: "enter", type: "(v)", meaning: "đi vào / đưa vào" },
  { word: "without", type: "(prep)", meaning: "không có" },
  { word: "train", type: "(n)", meaning: "xe lửa" },
  { word: "film", type: "(n)", meaning: "phim" },
  { word: "coupon", type: "(n)", meaning: "phiếu giảm giá" },
  { word: "size", type: "(n)", meaning: "kích thước / kích cỡ" },
  { word: "accounting", type: "(n)", meaning: "kế toán" },
  { word: "meal", type: "(n)", meaning: "bữa ăn" },
  { word: "try", type: "(v)", meaning: "cố gắng / thử" },
  { word: "cancel", type: "(v)", meaning: "hủy" },
  { word: "drive", type: "(v)", meaning: "lái xe" },
  { word: "vacation", type: "(n)", meaning: "kỳ nghỉ" },
  { word: "complain", type: "(v)", meaning: "phàn nàn" },
  { word: "reason", type: "(n)", meaning: "lí do" },
  { word: "gift", type: "(n)", meaning: "quà tặng" },
  { word: "sign", type: "(v)", meaning: "ký" },
  { word: "spend", type: "(v)", meaning: "chi tiêu / dành (thời gian)" },
  { word: "speak", type: "(v)", meaning: "nói / phát biểu" },
  { word: "factory", type: "(n)", meaning: "nhà máy" },
  { word: "welcome", type: "(v/adj)", meaning: "chào đón" },
  { word: "season", type: "(n)", meaning: "mùa" },
  { word: "top", type: "(n/adj)", meaning: "hàng đầu / trên cùng" },
  { word: "appointment", type: "(n)", meaning: "cuộc hẹn" },
  { word: "run", type: "(v)", meaning: "chạy" },
  { word: "music", type: "(n)", meaning: "âm nhạc" },
  { word: "air", type: "(n)", meaning: "không khí / hàng không" },
  { word: "wednesday", type: "(n)", meaning: "thứ Tư" },
  { word: "quickly", type: "(adv)", meaning: "nhanh chóng" },
  { word: "station", type: "(n)", meaning: "trạm / đài" },
  { word: "attract", type: "(v)", meaning: "thu hút" },
  { word: "weekend", type: "(n)", meaning: "cuối tuần" },
  { word: "well", type: "(adv)", meaning: "tốt" },
  { word: "activity", type: "(n)", meaning: "hoạt động" },
  { word: "organize", type: "(v)", meaning: "tổ chức / sắp xếp" },
  { word: "look for", type: "(v)", meaning: "tìm kiếm" },
  { word: "tuesday", type: "(n)", meaning: "thứ Ba" },
  { word: "then", type: "(adv)", meaning: "sau đó" },
  { word: "might", type: "(v)", meaning: "có thể" },
  { word: "explain", type: "(v)", meaning: "giải thích" },
  { word: "visitor", type: "(n)", meaning: "khách / du khách" },
  { word: "display", type: "(v/n)", meaning: "trưng bày" },
  { word: "believe", type: "(v)", meaning: "tin" },
  { word: "delay", type: "(v/n)", meaning: "trì hoãn" },
  { word: "wide", type: "(adj)", meaning: "rộng" },
  { word: "paper", type: "(n)", meaning: "giấy" },
  { word: "strong", type: "(adj)", meaning: "mạnh" },
  { word: "test", type: "(n/v)", meaning: "kiểm tra" },
  { word: "web", type: "(n)", meaning: "mạng" },
  { word: "desk", type: "(n)", meaning: "cái bàn" },
  { word: "life", type: "(n)", meaning: "cuộc sống / cuộc đời" },
  { word: "leave", type: "(v)", meaning: "rời đi / rời khỏi" },
  { word: "comment", type: "(n/v)", meaning: "lời bình" },
  { word: "teach", type: "(v)", meaning: "dạy" },
  { word: "course", type: "(n)", meaning: "khóa học" },
  { word: "lost", type: "(adj)", meaning: "mất" },
  { word: "late", type: "(adj/adv)", meaning: "trễ" },
  { word: "decision", type: "(n)", meaning: "quyết định" },
  { word: "retire", type: "(v)", meaning: "về hưu" },
  { word: "festival", type: "(n)", meaning: "lễ hội" },
  { word: "tourist", type: "(n)", meaning: "khách du lịch" },
  { word: "drink", type: "(v/n)", meaning: "uống / đồ uống" },
  { word: "party", type: "(n)", meaning: "bữa tiệc" },
  { word: "relations", type: "(n)", meaning: "quan hệ" },
  { word: "America", type: "(n)", meaning: "nước Mỹ" },
  { word: "someone", type: "(pron)", meaning: "ai đó" },
  { word: "garden", type: "(n)", meaning: "vườn" },
  { word: "volunteer", type: "(n/v)", meaning: "người tình nguyện" },
  { word: "person", type: "(n)", meaning: "người" },
  { word: "responsible", type: "(adj)", meaning: "chịu trách nhiệm" },
  { word: "sport", type: "(n)", meaning: "thể thao" },
  { word: "hospital", type: "(n)", meaning: "bệnh viện" },
  { word: "happen", type: "(v)", meaning: "xảy ra" },
  { word: "wish", type: "(v/n)", meaning: "muốn / chúc" },
  { word: "down", type: "(prep/adv)", meaning: "xuống" },
  { word: "too", type: "(adv)", meaning: "quá / cũng" },
  { word: "million", type: "(n)", meaning: "triệu" },
  { word: "camera", type: "(n)", meaning: "máy ảnh / máy quay phim" },
  { word: "Asia", type: "(n)", meaning: "châu Á" },
  { word: "often", type: "(adv)", meaning: "thường xuyên" },
  { word: "answer", type: "(v/n)", meaning: "trả lời" },
  { word: "demand", type: "(n/v)", meaning: "nhu cầu" },
  { word: "put", type: "(v)", meaning: "đặt / để" },
  { word: "happy", type: "(adj)", meaning: "vui" },
  { word: "front", type: "(n)", meaning: "trước" },
  { word: "movie", type: "(n)", meaning: "bộ phim" },
  { word: "seat", type: "(n)", meaning: "chỗ ngồi" },
  { word: "protect", type: "(v)", meaning: "bảo vệ" },
  { word: "difficult", type: "(adj)", meaning: "khó khăn" },
  { word: "talk", type: "(v)", meaning: "nói chuyện" },
  { word: "kitchen", type: "(n)", meaning: "nhà bếp" },
  { word: "lunch", type: "(n)", meaning: "bữa trưa" },
  { word: "maintain", type: "(v)", meaning: "duy trì / bảo trì" },
  { word: "easy", type: "(adj)", meaning: "dễ dàng" },
  { word: "away", type: "(adv)", meaning: "xa" },
  { word: "dinner", type: "(n)", meaning: "bữa tối" },
  { word: "television", type: "(n)", meaning: "truyền hình / tivi" },
  { word: "wait", type: "(v)", meaning: "chờ" },
  { word: "rise", type: "(v/n)", meaning: "tăng" },
  { word: "avoid", type: "(v)", meaning: "tránh" },
  { word: "understand", type: "(v)", meaning: "hiểu" },
  { word: "color", type: "(n)", meaning: "màu sắc" },
  { word: "deadline", type: "(n)", meaning: "hạn chót" },
  { word: "goal", type: "(n)", meaning: "mục tiêu" },
  { word: "post", type: "(v/n)", meaning: "đăng" },
  { word: "contain", type: "(v)", meaning: "chứa đựng" },
  { word: "agree", type: "(v)", meaning: "đồng ý" },
  { word: "finish", type: "(v)", meaning: "hoàn thành" },
  { word: "enough", type: "(adj/adv)", meaning: "đủ" },
  { word: "newspaper", type: "(n)", meaning: "báo" },
  { word: "look", type: "(v)", meaning: "nhìn" },
  { word: "simple", type: "(adj)", meaning: "đơn giản" },
  { word: "performance", type: "(n)", meaning: "buổi biểu diễn" },
  { word: "expensive", type: "(adj)", meaning: "đắt tiền" },
  { word: "afternoon", type: "(n)", meaning: "buổi chiều" },
  { word: "menu", type: "(n)", meaning: "thực đơn" },
  { word: "grow", type: "(v)", meaning: "gia tăng / phát triển" },
  { word: "together", type: "(adv)", meaning: "cùng / cùng nhau" },
  { word: "coffee", type: "(n)", meaning: "cà phê" },
  { word: "short", type: "(adj)", meaning: "ngắn" },
  { word: "branch", type: "(n)", meaning: "chi nhánh" },
  { word: "real", type: "(adj)", meaning: "thực sự" },
  { word: "famous", type: "(adj)", meaning: "nổi tiếng" },
  { word: "daily", type: "(adj/adv)", meaning: "hàng ngày" },
  { word: "weather", type: "(n)", meaning: "thời tiết" },
  { word: "everyone", type: "(pron)", meaning: "mọi người" },
  { word: "advice", type: "(n)", meaning: "lời khuyên" },
  { word: "friend", type: "(n)", meaning: "người bạn" },
  { word: "friendly", type: "(adj)", meaning: "thân thiện" },
  { word: "big", type: "(adj)", meaning: "lớn" },
  { word: "never", type: "(adv)", meaning: "không bao giờ" },
  { word: "box", type: "(n)", meaning: "hộp" },
  { word: "swimming pool", type: "(n)", meaning: "hồ bơi" },
  { word: "outside", type: "(adv/prep)", meaning: "bên ngoài" },
  { word: "salary", type: "(n)", meaning: "tiền lương" },
  { word: "responsibility", type: "(n)", meaning: "trách nhiệm" },
  { word: "fast", type: "(adj/adv)", meaning: "nhanh" },
  { word: "anyone", type: "(pron)", meaning: "bất kỳ ai" },
  { word: "carefully", type: "(adv)", meaning: "cẩn thận" },
  { word: "style", type: "(n)", meaning: "phong cách" },
  { word: "remind", type: "(v)", meaning: "nhắc nhở" },
  { word: "ability", type: "(n)", meaning: "khả năng" },
  { word: "adult", type: "(n)", meaning: "người lớn" },
  { word: "cook", type: "(v)", meaning: "nấu ăn" },
  { word: "save", type: "(v)", meaning: "tiết kiệm" },
  { word: "a lot of", type: "(quant)", meaning: "nhiều" },
  { word: "clear", type: "(adj)", meaning: "rõ ràng" },
  { word: "game", type: "(n)", meaning: "trò chơi" },
  { word: "graduate", type: "(v/n)", meaning: "tốt nghiệp" },
  { word: "share", type: "(v)", meaning: "chia sẻ" },
  { word: "walk", type: "(v)", meaning: "đi bộ" },
  { word: "beautiful", type: "(adj)", meaning: "đẹp" },
  { word: "hold", type: "(v)", meaning: "giữ" },
  { word: "yesterday", type: "(adv)", meaning: "hôm qua" },
  { word: "knowledge", type: "(n)", meaning: "kiến thức" },
  { word: "table", type: "(n)", meaning: "cái bàn" },
  { word: "picture", type: "(n)", meaning: "bức ảnh" },
  { word: "holiday", type: "(n)", meaning: "kỳ nghỉ / kỳ lễ" },
  { word: "culture", type: "(n)", meaning: "văn hóa" },
  { word: "half", type: "(n/det)", meaning: "nửa" },
  { word: "correct", type: "(adj/v)", meaning: "đúng / chỉnh sửa" },
  { word: "paint", type: "(v/n)", meaning: "sơn / vẽ" },
  { word: "usually", type: "(adv)", meaning: "thường xuyên" },
  { word: "last", type: "(adj)", meaning: "cuối cùng" },
  { word: "error", type: "(n)", meaning: "lỗi" },
  { word: "comfortable", type: "(adj)", meaning: "thoải mái" },
  { word: "wedding", type: "(n)", meaning: "đám cưới" },
  { word: "traveler", type: "(n)", meaning: "hành khách" },
  { word: "printer", type: "(n)", meaning: "máy in" },
  { word: "ready", type: "(adj)", meaning: "sẵn sàng" },
  { word: "everything", type: "(pron)", meaning: "mọi thứ" },
  { word: "clothing", type: "(n)", meaning: "quần áo" },
  { word: "fashion", type: "(n)", meaning: "thời trang" },
  { word: "topic", type: "(n)", meaning: "chủ đề" },
  { word: "exercise", type: "(n/v)", meaning: "tập (thể dục)" },
  { word: "sorry", type: "(adj)", meaning: "xin lỗi / tiếc" },
  { word: "eat", type: "(v)", meaning: "ăn" },
  { word: "third", type: "(n/adj)", meaning: "thứ ba / một phần ba" },
  { word: "door", type: "(n)", meaning: "cửa" },
  { word: "gym", type: "(n)", meaning: "phòng tập thể dục" },
  { word: "wear", type: "(v)", meaning: "mặc / mang" },
  { word: "young", type: "(adj)", meaning: "trẻ" },
  { word: "perfect", type: "(adj)", meaning: "hoàn hảo" },
  { word: "electricity", type: "(n)", meaning: "điện" },
  { word: "evening", type: "(n)", meaning: "buổi tối" },
  { word: "things", type: "(n)", meaning: "thứ / điều" },
  { word: "men", type: "(n)", meaning: "đàn ông" },
  { word: "stop", type: "(v)", meaning: "dừng / điểm dừng" },
  { word: "breakfast", type: "(n)", meaning: "bữa sáng" },
  { word: "reply", type: "(v/n)", meaning: "trả lời" },
  { word: "cut", type: "(v)", meaning: "cắt / cắt giảm" },
  { word: "step", type: "(n)", meaning: "bước" },
  { word: "weekly", type: "(adj/adv)", meaning: "hàng tuần" },
  { word: "suitable", type: "(adj)", meaning: "phù hợp" },
  { word: "search", type: "(v/n)", meaning: "tìm kiếm" },
  { word: "play", type: "(v)", meaning: "chơi" },
  { word: "right", type: "(adj/adv)", meaning: "đúng / bên phải" },
  { word: "dollar", type: "(n)", meaning: "đô la" },
  { word: "opinion", type: "(n)", meaning: "ý kiến" },
  { word: "seem", type: "(v)", meaning: "có vẻ như" },
  { word: "cooperation", type: "(n)", meaning: "sự hợp tác" },
  { word: "example", type: "(n)", meaning: "ví dụ" },
  { word: "band", type: "(n)", meaning: "ban nhạc" },
  { word: "resort", type: "(n)", meaning: "khu nghỉ mát" },
  { word: "age", type: "(n)", meaning: "tuổi" },
  { word: "on time", type: "(phrase)", meaning: "đúng giờ" },
  { word: "little", type: "(adj)", meaning: "ít" },
  { word: "traffic", type: "(n)", meaning: "giao thông" },
  { word: "key", type: "(n)", meaning: "chìa khóa / then chốt" },
  { word: "prize", type: "(n)", meaning: "giải thưởng" },
  { word: "woman", type: "(n)", meaning: "phụ nữ" },
  { word: "mobile", type: "(adj/n)", meaning: "di động" },
  { word: "heavy", type: "(adj)", meaning: "nặng / lớn" },
  { word: "tomorrow", type: "(adv/n)", meaning: "ngày mai" },
  { word: "busy", type: "(adj)", meaning: "bận rộn" },
  { word: "bag", type: "(n)", meaning: "túi / túi xách" },
  { word: "face", type: "(n)", meaning: "mặt / đối mặt" },
  { word: "white", type: "(n/adj)", meaning: "màu trắng" },
  { word: "blue", type: "(n/adj)", meaning: "xanh dương" },
  { word: "advise", type: "(v)", meaning: "khuyên / thông báo" },
  { word: "story", type: "(n)", meaning: "câu chuyện" },
  { word: "useful", type: "(adj)", meaning: "hữu ích" },
  { word: "black", type: "(n/adj)", meaning: "màu đen" },
  { word: "river", type: "(n)", meaning: "con sông" },
  { word: "depend", type: "(v)", meaning: "phụ thuộc" },
  { word: "compare", type: "(v)", meaning: "so sánh" },
  { word: "lake", type: "(n)", meaning: "hồ" },
  { word: "wine", type: "(n)", meaning: "rượu vang" },
  { word: "mistake", type: "(n)", meaning: "lỗi lầm / nhầm lẫn" },
  { word: "farm", type: "(n)", meaning: "nông trại" },
  { word: "mean", type: "(v)", meaning: "có nghĩa" },
  { word: "hand", type: "(n)", meaning: "tay" },
  { word: "brown", type: "(n/adj)", meaning: "màu nâu" },
  { word: "flower", type: "(n)", meaning: "hoa" },
  { word: "image", type: "(n)", meaning: "hình ảnh" },
  { word: "inside", type: "(prep/adv)", meaning: "bên trong" },
  { word: "swimming", type: "(n)", meaning: "bơi" },
  { word: "wash", type: "(v)", meaning: "giặt / rửa" },
  { word: "hard", type: "(adj/adv)", meaning: "chăm chỉ / khó" },
  { word: "doctor", type: "(n)", meaning: "bác sĩ" },
  { word: "discussion", type: "(n)", meaning: "buổi thảo luận" },
  { word: "modern", type: "(adj)", meaning: "hiện đại" },
  { word: "action", type: "(n)", meaning: "hành động" },
  { word: "mountain", type: "(n)", meaning: "ngọn núi" },
  { word: "perform", type: "(v)", meaning: "biểu diễn" },
  { word: "vegetables", type: "(n)", meaning: "rau" },
  { word: "beside", type: "(prep)", meaning: "bên cạnh" },
  { word: "cake", type: "(n)", meaning: "bánh" },
  { word: "fly", type: "(v)", meaning: "bay" },
  { word: "winter", type: "(n)", meaning: "mùa đông" },
  { word: "remember", type: "(v)", meaning: "nhớ" },
  { word: "red", type: "(n/adj)", meaning: "màu đỏ" },
  { word: "behind", type: "(prep/adv)", meaning: "phía sau" },
  { word: "boat", type: "(n)", meaning: "con thuyền" },
  { word: "uniform", type: "(n)", meaning: "đồng phục" },
  { word: "chair", type: "(n)", meaning: "ghế" },
  { word: "automatic", type: "(adj)", meaning: "tự động" },
  { word: "congratulations", type: "(n)", meaning: "chúc mừng" },
  { word: "watch", type: "(v/n)", meaning: "xem / đồng hồ" },
  { word: "bed", type: "(n)", meaning: "cái giường" },
  { word: "light", type: "(n/adj)", meaning: "ánh sáng / đèn" },
  { word: "foreign", type: "(adj)", meaning: "nước ngoài" },
  { word: "confident", type: "(adj)", meaning: "tự tin" },
  { word: "noon", type: "(n)", meaning: "trưa" },
  { word: "password", type: "(n)", meaning: "mật khẩu" },
  { word: "window", type: "(n)", meaning: "cửa sổ" },
  { word: "United States", type: "(n)", meaning: "Mỹ" },
  { word: "hot", type: "(adj)", meaning: "nóng" },
  { word: "fun", type: "(n/adj)", meaning: "vui" },
  { word: "teacher", type: "(n)", meaning: "giáo viên" },
  { word: "himself", type: "(pron)", meaning: "chính anh ấy" },
  { word: "fan", type: "(n)", meaning: "người hâm mộ" },
  { word: "beach", type: "(n)", meaning: "bãi biển" },
  { word: "forget", type: "(v)", meaning: "quên" },
  { word: "calendar", type: "(n)", meaning: "lịch" },
  { word: "speed", type: "(n)", meaning: "tốc độ" },
  { word: "study", type: "(v/n)", meaning: "học" },
  { word: "cream", type: "(n)", meaning: "kem" },
  { word: "body", type: "(n)", meaning: "cơ thể / thân" },
  { word: "shoe", type: "(n)", meaning: "giày" },
  { word: "fruit", type: "(n)", meaning: "trái cây" },
  { word: "love", type: "(v/n)", meaning: "yêu thích / yêu thương" },
  { word: "plane", type: "(n)", meaning: "máy bay" },
  { word: "animal", type: "(n)", meaning: "động vật" },
  { word: "parent", type: "(n)", meaning: "cha mẹ" },
  { word: "cheap", type: "(adj)", meaning: "rẻ" },
  { word: "drop", type: "(v)", meaning: "giảm / rơi" },
  { word: "trust", type: "(v/n)", meaning: "tin tưởng" },
  { word: "wall", type: "(n)", meaning: "bức tường" },
  { word: "green", type: "(n/adj)", meaning: "xanh lá" },
  { word: "dry", type: "(adj/v)", meaning: "khô" },
  { word: "accident", type: "(n)", meaning: "tai nạn" },
  { word: "sound", type: "(n/v)", meaning: "âm thanh" },
  { word: "spring", type: "(n)", meaning: "mùa xuân" },
  { word: "mind", type: "(n)", meaning: "tâm trí" },
  { word: "tea", type: "(n)", meaning: "trà" },
  { word: "truck", type: "(n)", meaning: "xe tải" },
  { word: "far", type: "(adj/adv)", meaning: "xa" },
  { word: "island", type: "(n)", meaning: "hòn đảo" },
  { word: "exit", type: "(n)", meaning: "lối ra" },
  { word: "break", type: "(v/n)", meaning: "làm vỡ / phá vỡ" },
  { word: "billion", type: "(n)", meaning: "một tỷ" },
  { word: "stand", type: "(v)", meaning: "đứng" },
  { word: "refrigerator", type: "(n)", meaning: "tủ lạnh" },
  { word: "bike", type: "(n)", meaning: "xe đạp" },
  { word: "fire", type: "(n)", meaning: "vụ cháy / chữa cháy" },
  { word: "bedroom", type: "(n)", meaning: "phòng ngủ" },
  { word: "fine", type: "(adj)", meaning: "tốt" },
  { word: "hello", type: "(int)", meaning: "chào" },
  { word: "clothes", type: "(n)", meaning: "quần áo" },
  { word: "hundred", type: "(n)", meaning: "một trăm" },
  { word: "wrong", type: "(adj)", meaning: "sai" },
  { word: "Mrs.", type: "(n)", meaning: "bà" },
  { word: "bad", type: "(adj)", meaning: "xấu / tồi tệ" },
  { word: "eye", type: "(n)", meaning: "mắt" },
  { word: "cheese", type: "(n)", meaning: "phô mai" },
  { word: "bicycle", type: "(n)", meaning: "xe đạp" },
  { word: "star", type: "(n)", meaning: "ngôi sao" },
  { word: "map", type: "(n)", meaning: "bản đồ" },
  { word: "hair", type: "(n)", meaning: "tóc" },
  { word: "cell phone", type: "(n)", meaning: "điện thoại di động" },
  { word: "sea", type: "(n)", meaning: "biển" },
  { word: "shirt", type: "(n)", meaning: "áo sơ mi" },
  { word: "carry", type: "(v)", meaning: "mang / mang theo" },
  { word: "twelve", type: "(n)", meaning: "mười hai" },
  { word: "middle", type: "(n/adj)", meaning: "giữa" },
  { word: "sometimes", type: "(adv)", meaning: "đôi khi" },
  { word: "bathroom", type: "(n)", meaning: "phòng tắm" },
  { word: "warm", type: "(adj)", meaning: "ấm" },
  { word: "nothing", type: "(pron)", meaning: "không cái gì" },
  { word: "lesson", type: "(n)", meaning: "bài học" },
  { word: "actor", type: "(n)", meaning: "diễn viên" },
  { word: "practice", type: "(v/n)", meaning: "luyện tập" },
  { word: "rain", type: "(n/v)", meaning: "mưa" },
  { word: "heart", type: "(n)", meaning: "trái tim" },
  { word: "sit", type: "(v)", meaning: "ngồi" },
  { word: "myself", type: "(pron)", meaning: "chính tôi" },
  { word: "miss", type: "(v/n)", meaning: "nhớ / cô (danh xưng)" },
  { word: "thousand", type: "(n)", meaning: "một nghìn" },
  { word: "rice", type: "(n)", meaning: "gạo" },
  { word: "ourselves", type: "(pron)", meaning: "chính chúng tôi" },
  { word: "maximum", type: "(n/adj)", meaning: "tối đa" },
  { word: "kid", type: "(n)", meaning: "trẻ em" },
  { word: "voice", type: "(n)", meaning: "giọng nói" },
  { word: "quiet", type: "(adj)", meaning: "yên tĩnh" },
  { word: "apple", type: "(n)", meaning: "quả táo" },
  { word: "turn off", type: "(v)", meaning: "tắt" },
  { word: "alone", type: "(adj/adv)", meaning: "chỉ riêng / một mình" },
  { word: "sun", type: "(n)", meaning: "mặt trời" },
  { word: "listen", type: "(v)", meaning: "nghe" },
  { word: "draw", type: "(v)", meaning: "vẽ" },
  { word: "sick", type: "(adj)", meaning: "bị bệnh" },
  { word: "police", type: "(n)", meaning: "cảnh sát" },
  { word: "anytime", type: "(adv)", meaning: "bất kỳ lúc nào" },
  { word: "zoo", type: "(n)", meaning: "sở thú" },
  { word: "toy", type: "(n)", meaning: "đồ chơi" },
  { word: "dream", type: "(n/v)", meaning: "ước mơ" },
  { word: "T-shirt", type: "(n)", meaning: "áo thun" },
  { word: "dish", type: "(n)", meaning: "đĩa / món ăn" },
  { word: "board", type: "(n)", meaning: "bảng" },
  { word: "post office", type: "(n)", meaning: "bưu điện" },
  { word: "kind", type: "(adj/n)", meaning: "tử tế / loại" },
  { word: "let's", type: "(phrase)", meaning: "hãy" },
  { word: "waste", type: "(v/n)", meaning: "lãng phí" },
  { word: "tour guide", type: "(n)", meaning: "hướng dẫn viên du lịch" },
  { word: "present", type: "(n/adj/v)", meaning: "món quà / hiện tại / trình bày" },
  { word: "soft", type: "(adj)", meaning: "mềm / nhẹ" },
  { word: "press", type: "(v/n)", meaning: "ấn nút / báo chí" },
  { word: "glass", type: "(n)", meaning: "cái ly / kính" }
];

export default function App() {
  const [dataSource, setDataSource] = useState(INITIAL_DATA);
  const [gameState, setGameState] = useState('start'); // start, playing, result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  
  // States cho tính năng AI
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [topicInput, setTopicInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState('');
  
  // Dữ liệu câu hỏi cho vòng chơi hiện tại
  const [quizData, setQuizData] = useState([]);
  
  // Lưu trữ các câu trả lời sai để ôn lại
  const [wrongAnswers, setWrongAnswers] = useState([]);

  // Hàm trộn mảng ngẫu nhiên
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Chuẩn bị câu hỏi từ danh sách
  const prepareQuestions = (sourceData, count = 10) => {
    const shuffledWords = shuffleArray(sourceData);
    const selectedWords = shuffledWords.slice(0, Math.min(count, shuffledWords.length));
    
    return selectedWords.map(item => {
      const correctMeaning = item.meaning;
      // Lấy đáp án nhiễu từ dataSource hiện tại
      const otherMeanings = dataSource
        .filter(i => i.word !== item.word)
        .map(i => i.meaning);
      
      const wrongOptions = shuffleArray(otherMeanings).slice(0, 3);
      const options = shuffleArray([correctMeaning, ...wrongOptions]);
      
      return {
        ...item,
        correctAnswer: correctMeaning,
        options: options
      };
    });
  };

  const startGame = () => {
    const questions = prepareQuestions(dataSource, 15);
    setQuizData(questions);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setWrongAnswers([]);
    setGeneratedStory(''); // Reset story
    resetQuestionState();
  };

  const startReviewMistakes = () => {
    const questions = prepareQuestions(wrongAnswers, wrongAnswers.length); 
    setQuizData(questions);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0); 
    setStreak(0);
    setWrongAnswers([]);
    resetQuestionState();
  };

  const resetQuestionState = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const handleAnswerSelect = (answer) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    const currentQuestion = quizData[currentQuestionIndex];
    const correct = answer === currentQuestion.correctAnswer;
    
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 10 + (streak * 2));
      setStreak(s => s + 1);
    } else {
      setStreak(0);
      setWrongAnswers(prev => [...prev, currentQuestion]);
    }

    setTimeout(() => {
      handleNextQuestion();
    }, 700);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      resetQuestionState();
    } else {
      setGameState('result');
    }
  };
  
  // Hàm phát âm từ vựng
  const handleSpeak = (text, e) => {
    e.stopPropagation(); // Ngăn sự kiện click lan ra ngoài
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US'; // Giọng Anh Mỹ
    window.speechSynthesis.speak(utterance);
  };

  // --- GEMINI API INTEGRATIONS ---

  const callGemini = async (prompt) => {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return null;
    }
  };

  // 1. Tạo từ vựng theo chủ đề
  const handleGenerateVocabulary = async () => {
    if (!topicInput.trim()) return;
    setIsGenerating(true);

    const prompt = `List 10 common English vocabulary words related to the topic "${topicInput}". 
    Format the response as a valid JSON array of objects. 
    Each object must have these keys: "word" (English word), "type" (short part of speech like (n), (v), (adj)), "meaning" (Vietnamese translation). 
    Do not use markdown code blocks, just return the raw JSON array.`;

    const result = await callGemini(prompt);

    if (result) {
      try {
        // Clean up markdown if present (just in case)
        const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim();
        const newWords = JSON.parse(cleanJson);
        
        if (Array.isArray(newWords)) {
            setDataSource(prev => [...newWords, ...prev]); // Add new words to top
            setShowTopicModal(false);
            setTopicInput('');
            alert(`Đã thêm thành công ${newWords.length} từ vựng về chủ đề "${topicInput}"!`);
        }
      } catch (e) {
        alert("Có lỗi khi xử lý dữ liệu từ AI. Vui lòng thử lại.");
      }
    } else {
        alert("Không thể kết nối với AI. Vui lòng thử lại sau.");
    }
    setIsGenerating(false);
  };

  // 2. Tạo câu chuyện từ các từ sai
  const handleGenerateStory = async () => {
    if (wrongAnswers.length === 0) return;
    setIsGenerating(true);
    
    const wordsList = wrongAnswers.map(w => w.word).join(", ");
    const prompt = `Write a short, funny story (max 100 words) in English that uses all of these words: ${wordsList}. 
    Then provide a Vietnamese translation of the story. 
    Format:
    [English Story]
    
    [Vietnamese Translation]`;

    const result = await callGemini(prompt);
    setGeneratedStory(result);
    setIsGenerating(false);
  };

  // --- RENDER ---

  // Modal thêm chủ đề
  const renderTopicModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                    Thêm chủ đề AI
                </h3>
                <button onClick={() => setShowTopicModal(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-6 h-6" />
                </button>
            </div>
            <p className="text-sm text-slate-500 mb-4">Nhập chủ đề bạn muốn học (VD: Bóng đá, IT, Nấu ăn...), AI sẽ tạo bộ từ vựng cho bạn.</p>
            <input 
                type="text" 
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="Nhập chủ đề..."
                className="w-full border border-slate-200 rounded-xl p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
                onClick={handleGenerateVocabulary}
                disabled={isGenerating || !topicInput.trim()}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-lg transition-all"
            >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                {isGenerating ? "Đang tạo..." : "Tạo từ vựng ngay"}
            </button>
        </div>
    </div>
  );

  // Màn hình chào mừng
  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans relative">
        {showTopicModal && renderTopicModal()}
        
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">English Master</h1>
          <p className="text-slate-500 mb-6">Kho từ vựng hiện tại: <span className="font-bold text-indigo-600">{dataSource.length}</span> từ</p>
          
          <div className="space-y-3">
            <button 
                onClick={startGame}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-200"
            >
                Bắt đầu ngay
            </button>
            
            <button 
                onClick={() => setShowTopicModal(true)}
                className="w-full bg-white border-2 border-indigo-100 hover:border-indigo-300 text-indigo-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
                <Plus className="w-5 h-5" />
                Thêm chủ đề mới (AI)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Màn hình kết quả
  if (gameState === 'result') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center my-4 relative">
          
          {/* Nút Home ở màn hình kết quả */}
          <button 
            onClick={() => setGameState('start')}
            className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
            title="Về trang chủ"
          >
            <Home className="w-5 h-5" />
          </button>

          <div className="w-24 h-24 mx-auto mb-6 relative">
             <div className={`absolute inset-0 rounded-full animate-pulse ${wrongAnswers.length === 0 ? 'bg-yellow-100' : 'bg-slate-100'}`}></div>
             <Trophy className={`w-12 h-12 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${wrongAnswers.length === 0 ? 'text-yellow-500' : 'text-slate-400'}`} />
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {wrongAnswers.length === 0 ? "Xuất sắc!" : "Hoàn thành!"}
          </h2>
          <p className="text-slate-500 mb-6">
            {wrongAnswers.length === 0 
              ? "Bạn đã trả lời đúng tất cả!" 
              : `Bạn làm sai ${wrongAnswers.length} câu.`}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1">Điểm số</p>
              <p className="text-2xl font-bold text-indigo-600">{score}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1">Độ chính xác</p>
              <p className="text-2xl font-bold text-indigo-600">
                {Math.round(((quizData.length - wrongAnswers.length) / quizData.length) * 100)}%
              </p>
            </div>
          </div>

          {/* AI Story Generation Area */}
          {generatedStory && (
              <div className="bg-indigo-50 p-4 rounded-xl text-left mb-6 animate-in slide-in-from-bottom-5">
                  <h4 className="font-bold text-indigo-800 flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4" /> Câu chuyện ghi nhớ:
                  </h4>
                  <div className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                      {generatedStory}
                  </div>
              </div>
          )}

          <div className="space-y-3">
            {wrongAnswers.length > 0 && !generatedStory && (
                 <button 
                    onClick={handleGenerateStory}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-200"
                 >
                    {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    Tạo câu chuyện ghi nhớ (AI)
                 </button>
            )}

            {wrongAnswers.length > 0 && (
              <button 
                onClick={startReviewMistakes}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-200"
              >
                <RotateCcw className="w-5 h-5" />
                Ôn lại {wrongAnswers.length} câu sai
              </button>
            )}
            
            <button 
              onClick={startGame}
              className={`w-full font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${wrongAnswers.length > 0 ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'}`}
            >
              <RefreshCw className="w-5 h-5" />
              Chơi ván mới
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Màn hình chơi game (Quiz)
  const currentQuestion = quizData[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 px-2">
          
          {/* Nút Home ở màn hình chơi */}
          <button 
            onClick={() => setGameState('start')}
            className="p-2 bg-white rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm"
            title="Về trang chủ"
          >
            <Home className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-bold">
              Câu {currentQuestionIndex + 1}/{quizData.length}
            </div>
          </div>
          <div className="flex items-center gap-4">
             {streak > 1 && (
                <div className="flex items-center gap-1 text-orange-500 font-bold animate-bounce">
                  <Star className="w-4 h-4 fill-current" />
                  <span>x{streak}</span>
                </div>
             )}
             <div className="text-slate-600 font-bold">
               {score}
             </div>
          </div>
        </div>

        {/* Card câu hỏi */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative">
          
          <div className="absolute top-0 left-0 h-1 bg-slate-100 w-full">
            <div 
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${((currentQuestionIndex) / quizData.length) * 100}%` }}
            ></div>
          </div>

          <div className="bg-indigo-600 p-10 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
               <div className="absolute top-[-20%] left-[-20%] w-40 h-40 bg-white rounded-full"></div>
               <div className="absolute bottom-[-20%] right-[-20%] w-40 h-40 bg-white rounded-full"></div>
            </div>
            
            <div className="relative z-10 flex items-center justify-center gap-3 mb-2">
                <h2 className="text-4xl font-bold text-white">
                {currentQuestion.word}
                </h2>
                {/* Nút phát âm */}
                <button 
                    onClick={(e) => handleSpeak(currentQuestion.word, e)}
                    className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-all transform hover:scale-110"
                    title="Nghe phát âm"
                >
                    <Volume2 className="w-6 h-6" />
                </button>
            </div>
            
            <div className="relative z-10 inline-block bg-indigo-800 text-indigo-200 px-3 py-1 rounded-full text-sm font-medium mb-2">
              {currentQuestion.type}
            </div>
            
            <p className="text-indigo-200 text-sm relative z-10 block mt-1">Chọn nghĩa đúng</p>
          </div>

          <div className="p-4 grid gap-3">
            {currentQuestion.options.map((option, index) => {
              let buttonStyle = "bg-slate-50 hover:bg-indigo-50 border-2 border-slate-100 text-slate-700 shadow-sm";
              let icon = null;

              if (selectedAnswer !== null) {
                if (option === currentQuestion.correctAnswer) {
                  buttonStyle = "bg-green-100 border-green-500 text-green-700";
                  icon = <Check className="w-5 h-5" />;
                } else if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
                  buttonStyle = "bg-red-100 border-red-500 text-red-700";
                  icon = <X className="w-5 h-5" />;
                } else {
                  buttonStyle = "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
                }
              }

              return (
                <button
                  key={index}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswerSelect(option)}
                  className={`w-full p-4 rounded-xl font-medium text-left transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
                >
                  <span className="flex-1 text-lg">{option}</span>
                  {icon}
                </button>
              );
            })}
          </div>
          
          <div className="h-4 bg-white"></div> 
        </div>
      </div>
    </div>
  );
}