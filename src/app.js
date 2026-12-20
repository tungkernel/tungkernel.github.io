/* ================================================================
   Lufinn (Nguyen Hoang Tung) — Portfolio & Project Showcase Logic
   Zero-Dependency ES6+: Bilingual VI/EN, Theme/Eco, Scroll-Spy,
   Project Filtering, ZCL Multi-Platform Downloads, Contact Form
   ================================================================ */

(function () {
  'use strict';

  // ----------------------------------------------------------------
  // 1. BILINGUAL DICTIONARY (100% VI / EN PARITY)
  // ----------------------------------------------------------------
  const i18n = {
    vi: {
      skip_to_content: 'Chuyển tới nội dung chính',
      nav_about: 'Giới thiệu',
      nav_projects: 'Dự án',
      nav_skills: 'Kỹ năng',
      nav_contact: 'Liên hệ',
      nav_menu_title: 'Menu',

      hero_pill: 'Xin chào · Chào mừng đến với Lufinn',
      hero_name: 'Nguyễn Hoàng Tùng',
      hero_role: 'Sinh viên năm 3 PTIT',
      hero_tagline: 'Phần mềm thực tế, AI ứng dụng và nghiên cứu Vision-Language Models.',
      hero_cta_projects: 'Xem dự án',
      hero_cta_contact: 'Liên hệ',
      portrait_sub: 'PTIT Hà Nội · IT',

      about_title: 'Giới thiệu',
      about_bio_p1: 'Sinh viên CNTT tại PTIT Hà Nội, nền tảng vững về <strong>DSA C/C++</strong>. Xây dựng phần mềm Desktop/Web đầu cuối, hệ thống <strong>AI/RAG</strong> và nghiên cứu <strong>Vision-Language Models</strong> tại DSLAB.',
      meta_edu_label: 'Học vấn',
      meta_edu_val: 'PTIT Hà Nội · CNTT',
      meta_research_label: 'Nghiên cứu',
      meta_research_val: 'DSLAB · Test-Time Adaptation (VLM)',
      meta_core_label: 'Nền tảng',

      focus_ai_pt1: 'Nghiên cứu Online TTA cho CLIP & SigLIP tại DSLAB.',
      focus_ai_pt2: 'Pipeline RAG tiếng Việt (bge-m3 + BM25) có trích dẫn nguồn.',
      focus_ai_pt3: 'Triển khai AI qua FastAPI, SSE và Local AI trên CPU.',

      focus_sw_pt1: 'Nền tảng DSA C/C++, OOP và tối ưu hiệu năng.',
      focus_sw_pt2: 'Ứng dụng Desktop đa nền tảng Windows, macOS, Linux.',
      focus_sw_pt3: 'Backend API & Web với FastAPI, Spring Boot, React, MySQL.',

      proj_title: 'Dự án',
      filter_all: 'Tất cả',
      filter_ai: 'AI & RAG',
      filter_software: 'Phần mềm & ZCL',
      filter_game: 'Java & Game',
      btn_live_demo: 'Live Demo',
      btn_source_code: 'Source Code',
      btn_discuss_research: 'Trao đổi về nghiên cứu',
      btn_detail_download_tp: 'Chi tiết & Tải v1.8.5',
      btn_view_detail: 'Xem chi tiết kiến trúc',
      btn_download_game: 'Tải game (itch.io)',
      btn_website: 'Website',

      p_capta_cat: 'Nghiên cứu khoa học · DSLAB',
      p_capta_status: 'Đang thực hiện · VLM TTA',
      p_capta_metric: 'Backprop-free Online TTA · CLIP & SigLIP · Classic & Stress Streams',
      p_capta_desc: 'Cải tiến PTA bằng neo văn bản cố định, khử lệch nón, điều tiết Non-IID và làm trắng phổ hạng thấp trên nhiều backbone.',

      p_neorag_cat: 'AI · RAG Tiếng Việt',
      p_neorag_metric: 'Public Test: 52.40 (Baseline) → 86.17 pts · Retrieval 88.55 · Generation 83.80',
      p_neorag_desc: 'RAG hỏi đáp tiếng Việt về cộng đồng S2B trên 118 tài liệu gốc, dùng Query Rewriting, Hybrid Retrieval (bge-m3 + BM25) và FastAPI + SSE.',

      p_tp_cat: 'Phần mềm Desktop · Mã nguồn mở',
      p_tp_desc: 'Truyền file và thư mục nội bộ 100 MB/s – 1 GB/s không đám mây, tự nối lại khi rớt mạng, nhắn tin trực tiếp, bong bóng thả tệp nổi và Web LAN Hub (QR/PIN) cho điện thoại.',

      p_gnivol_cat: 'Game · Java Core · CLB ProPTIT',
      p_gnivol_desc: 'Visual Novel kinh dị 100% Java + LibGDX/OpenGL cho Contest Java Core CLB ProPTIT, vận hành nhóm theo Scrumban và Linear.',

      p_rm_status: 'Đang phát triển',

      p_mind_cat: 'Local AI · Ngoại tuyến',
      p_mind_status: 'Đang phát triển',
      mind_chip_6d: 'Bản đồ 6 chiều',
      p_mind_desc: 'Trợ lý AI chạy 100% CPU trên Windows (RAM từ 8 GB), lưu cục bộ Bản đồ thấu hiểu 6 chiều hoàn toàn ngoại tuyến.',

      small_proj_title: 'Dự án khác & Bài tập lớn',
      sp_zclremote_desc: 'Điều khiển máy tính từ xa qua mạng Wi-Fi/LAN nội bộ với độ trễ thấp.',
      tag_btl: 'BTL PTIT',
      tag_personal: 'Cá nhân / Học tập',
      tag_ai_wiki: 'Tài liệu AI',
      sp_smartparking_desc: 'Quản lý bãi đỗ xe thông minh với CSDL 13 bảng MySQL 8 và giao diện Web.',
      sp_minishop_desc: 'Ứng dụng bán hàng mini cho Windows, đóng gói chạy độc lập không cần Java.',
      sp_btlpython_desc: 'Thu thập, làm sạch và phân tích dữ liệu cầu thủ EPL 2024–2025.',
      sp_eduflaw_desc: 'Web minh họa trực quan các lỗ hổng bảo mật web và cách phòng tránh.',
      sp_aiatlas_desc: 'Wiki và lộ trình học AI song ngữ từ Python nền tảng đến LLMs.',
      sp_flappy_desc: 'Game Flappy Bird phát triển bằng Java và framework LibGDX.',
      sp_caro_desc: 'Cờ Caro bằng Python với thuật toán kiểm tra trạng thái bàn cờ.',

      skills_title: 'Kỹ năng',
      sk_grp_lang: 'Ngôn ngữ',
      sk_grp_tools: 'Công cụ',
      sk_problem_solving: 'Tư duy tối ưu & Làm việc nhóm',

      contact_title: 'Liên hệ',
      btn_copy: 'Sao chép',
      form_name_label: 'Tên',
      form_name_ph: 'Tên của bạn...',
      form_contact_label: 'Email',
      form_contact_ph: 'email@domain.com',
      form_msg_label: 'Tin nhắn',
      form_msg_ph: 'Nội dung cần trao đổi...',
      form_submit_btn: 'Gửi',
      form_sending: 'Đang gửi...',
      form_sent_ok: 'Đã gửi tin nhắn thành công. Tôi sẽ phản hồi bạn trong thời gian sớm nhất.',
      form_sent_fallback: 'Không thể gửi tự động lúc này. Bạn có thể mở Email trực tiếp hoặc sao chép nội dung bên dưới.',
      form_validation_err: 'Vui lòng điền đầy đủ tên, thông tin liên hệ và nội dung tin nhắn.',
      form_open_mail: 'Mở ứng dụng Email',
      form_copy_msg: 'Sao chép nội dung',

      btn_back_portfolio: 'Quay lại Portfolio',
      detail_tp_status: 'Chính thức · v1.8.5',
      dt_tp_lede: 'Chuyển file và thư mục dung lượng lớn, nhắn tin trực tiếp nhiều dòng và đồng bộ khay nhớ tạm giữa các máy tính cùng mạng nội bộ, kèm Web LAN Hub (PWA) vào bằng QR hoặc mã PIN 6 số cho điện thoại và trình duyệt.',
      dl_tp_auto: 'Tải ZCL Teleport v1.8.5',
      dt_tp_dl_heading: 'Tải ZCL Teleport theo hệ điều hành',
      dt_tp_dl_note: 'Bản Windows được kiểm thử thường xuyên trên máy thật. Bản macOS (.dmg) và Linux (.AppImage) được đóng gói tự động qua GitHub Actions.',
      os_tag_tested: 'Kiểm thử máy thật',
      os_tag_ci: 'CI Build',
      dl_btn_win_exe: 'Tải bộ cài (.exe · 25.5 MB)',
      dl_btn_win_zip: 'Bản chạy ngay (.zip · 33.7 MB)',
      dl_btn_win_cli: 'Bản dòng lệnh CLI (.zip · 14.9 MB)',
      dl_btn_mac_dmg: 'Tải ảnh đĩa (.dmg · 41.1 MB)',
      dl_btn_linux_appimage: 'Tải AppImage (72.7 MB)',
      os_tip_mac: 'Mở lần đầu: chuột phải vào ứng dụng → chọn Open và cấp quyền Local Network.',
      os_tip_linux: 'Cấp quyền chạy bằng <code>chmod +x</code> rồi khởi chạy trực tiếp.',
      dt_tp_gallery_title: 'Giao diện thực tế',
      dt_features_title: 'Điểm nổi bật kỹ thuật',
      dt_tp_f1_title: 'Tự nối lại xuyên gián đoạn',
      dt_tp_f1_desc: 'Khi đang gửi tệp hàng chục GB mà rớt Wi-Fi hoặc tắt máy đột ngột, bật lại ứng dụng sẽ tự gửi tiếp đúng đoạn còn thiếu.',
      dt_tp_f2_title: 'Chỉ truyền phần thay đổi',
      dt_tp_f2_desc: 'Tự nhận diện và chỉ truyền những khối dữ liệu thực sự thay đổi khi cập nhật lại tệp dung lượng lớn.',
      dt_tp_f3_title: 'Bong bóng thả tệp & Thư mục tự đẩy',
      dt_tp_f3_desc: 'Ghim bong bóng nổi theo từng thiết bị để kéo-thả gửi tức thì, kết hợp thư mục tự đẩy và tự phân loại tệp nhận.',
      dt_tp_f4_title: 'Nhắn tin trực tiếp & Web LAN Hub (PWA)',
      dt_tp_f4_desc: 'Nhắn tin nhiều dòng, đồng bộ clipboard giữa các máy tính và mở Web LAN Hub (QR/PIN 6 số) cho điện thoại và trình duyệt gửi trực tiếp cho nhau không cần cài app.',

      dt_rm_lede: 'Ứng dụng điều khiển máy tính từ xa qua mạng Wi-Fi/LAN trong phòng, mục tiêu đạt khung hình 60 FPS mượt mà, độ trễ thấp và có nút dừng khẩn cấp.',
      dt_rm_wip_note: 'Đang trong giai đoạn phát triển — sẽ mở tải khi hoàn thiện',
      dt_rm_f1_title: 'Phản hồi tức thì qua LAN',
      dt_rm_f1_desc: 'Truyền thẳng giữa hai máy trong mạng nội bộ giúp thao tác chuột phím mượt mà, hạn chế tối đa độ trễ.',
      dt_rm_f2_title: 'Tự tối ưu khung hình 60 FPS',
      dt_rm_f2_desc: 'Điều chỉnh chất lượng truyền hình ảnh thích ứng theo băng thông mạng Wi-Fi để giữ chuyển động ổn định.',
      dt_rm_f3_title: 'Hoạt động không cần Internet',
      dt_rm_f3_desc: 'Chỉ cần chung mạng nội bộ, hai máy tính vẫn kết nối và điều khiển bình thường ngay cả khi mất mạng ngoài.',
      dt_rm_f4_title: 'Xin phép & Ngắt khẩn cấp',
      dt_rm_f4_desc: 'Hiển thị xác nhận trước khi cấp quyền điều khiển và trang bị nút ngắt phiên làm việc một chạm.',

      dt_mind_lede: 'Trợ lý AI cá nhân chạy 100% bằng CPU trên máy tính Windows, lưu cục bộ Bản đồ thấu hiểu 6 chiều hoàn toàn ngoại tuyến mà không gửi dữ liệu lên đám mây.',
      mind_d1: 'Hồ sơ cá nhân',
      mind_d2: 'Thói quen',
      mind_d3: 'Lịch trình',
      mind_d4: 'Quan hệ',
      mind_d5: 'Tính cách',
      mind_d6: 'Điểm mạnh / lưu ý',
      dt_mind_f1_title: 'Bản đồ thấu hiểu 6 chiều',
      dt_mind_f1_desc: 'Tự động tổ chức ngữ cảnh về hồ sơ, thói quen, lịch trình, mối quan hệ, tính cách và lưu ý cá nhân ngay trên máy.',
      dt_mind_f2_title: 'Chạy 100% bằng CPU phổ thông',
      dt_mind_f2_desc: 'Tối ưu suy luận cục bộ không yêu cầu GPU rời, hoạt động ổn định với mức RAM khuyến nghị từ 8 GB.',
      dt_mind_f3_title: 'Cập nhật liên tục qua hội thoại',
      dt_mind_f3_desc: 'Kết hợp khởi tạo nhanh ban đầu và cập nhật tri thức cá nhân trong quá trình trò chuyện hằng ngày.',
      dt_mind_f4_title: 'Toàn quyền kiểm soát dữ liệu',
      dt_mind_f4_desc: 'Không máy chủ ngoài — người dùng trực tiếp xem, chỉnh sửa hoặc xóa mọi mục thông tin đã lưu.',

      faq_heading: 'Câu hỏi thường gặp về bộ ZCL',
      faq_q1: 'Windows SmartScreen hiện cảnh báo khi cài đặt thì xử lý thế nào?',
      faq_a1: 'Vì phần mềm mã nguồn mở cá nhân chưa mua chứng chỉ ký số thương mại, Windows sẽ hỏi xác nhận lần đầu. Chọn "More info" (Thông tin thêm) rồi bấm "Run anyway" (Vẫn chạy).',
      faq_q2: 'Hai máy cùng Wi-Fi nhưng không thấy nhau trong danh sách?',
      faq_a2: 'Hãy chuyển mạng Wi-Fi Windows sang chế độ Private (Mạng riêng tư) và cho phép ứng dụng đi qua Windows Defender Firewall ở cả hai máy.',
      faq_q3: 'Dữ liệu có đi qua máy chủ bên ngoài không?',
      faq_a3: 'Không. Toàn bộ tệp, hình ảnh và ngữ cảnh được truyền trực tiếp trong mạng nội bộ hoặc lưu hoàn toàn trên máy cá nhân.',

      modal_close_btn: 'Đóng',
      modal_smartscreen_tip: 'Khi Windows SmartScreen hỏi xác nhận lần đầu, chọn "More info" rồi bấm "Run anyway".',
      modal_mac_tip: 'Trên macOS lần đầu mở, chuột phải vào ứng dụng → chọn Open và cấp quyền Local Network.',
      modal_linux_tip: 'Trên Linux, cấp quyền thực thi bằng lệnh chmod +x trước khi chạy file AppImage.',
      modal_btn_download: 'Bắt đầu tải xuống',
      modal_btn_release: 'Xem trang phát hành trên GitHub',

      toast_copied: 'Đã sao chép vào khay nhớ tạm.',
      toast_downloading: 'Đang bắt đầu tải xuống...'
    },

    en: {
      skip_to_content: 'Skip to main content',
      nav_about: 'About',
      nav_projects: 'Projects',
      nav_skills: 'Skills',
      nav_contact: 'Contact',
      nav_menu_title: 'Menu',

      hero_pill: 'Hello · Welcome to Lufinn',
      hero_name: 'Nguyen Hoang Tung',
      hero_role: '3rd-Year Student at PTIT',
      hero_tagline: 'Practical software, applied AI, and Vision-Language Model research.',
      hero_cta_projects: 'Projects',
      hero_cta_contact: 'Contact',
      portrait_sub: 'PTIT Hanoi · IT',

      about_title: 'About',
      about_bio_p1: 'IT student at PTIT Hanoi with strong <strong>C/C++ DSA</strong> fundamentals. Building end-to-end Desktop/Web software, <strong>AI/RAG</strong> systems, and <strong>Vision-Language Model</strong> research at DSLAB.',
      meta_edu_label: 'Education',
      meta_edu_val: 'PTIT Hanoi · IT',
      meta_research_label: 'Research',
      meta_research_val: 'DSLAB · Test-Time Adaptation (VLM)',
      meta_core_label: 'Core Stack',

      focus_ai_pt1: 'Online TTA research for CLIP & SigLIP at DSLAB.',
      focus_ai_pt2: 'Vietnamese RAG pipeline (bge-m3 + BM25) with grounded citations.',
      focus_ai_pt3: 'Serving AI via FastAPI, SSE, and CPU-friendly Local AI.',

      focus_sw_pt1: 'C/C++ DSA, OOP, and performance optimization.',
      focus_sw_pt2: 'Cross-platform Desktop apps for Windows, macOS, and Linux.',
      focus_sw_pt3: 'Backend APIs & Web apps with FastAPI, Spring Boot, React, MySQL.',

      proj_title: 'Projects',
      filter_all: 'All',
      filter_ai: 'AI & RAG',
      filter_software: 'Software & ZCL',
      filter_game: 'Java & Game',
      btn_live_demo: 'Live Demo',
      btn_source_code: 'Source Code',
      btn_discuss_research: 'Discuss this Research',
      btn_detail_download_tp: 'Details & Download v1.8.5',
      btn_view_detail: 'Inspect Architecture',
      btn_download_game: 'Download (itch.io)',
      btn_website: 'Website',

      p_capta_cat: 'Scientific Research · DSLAB',
      p_capta_status: 'Ongoing · VLM TTA',
      p_capta_metric: 'Backprop-free Online TTA · CLIP & SigLIP · Classic & Stress Streams',
      p_capta_desc: 'Upgrades PTA with fixed text anchors, cone de-biasing, Non-IID burst regulation, and low-rank spectral whitening across backbones.',

      p_neorag_cat: 'AI · Vietnamese RAG',
      p_neorag_metric: 'Public Test: 52.40 (Baseline) → 86.17 pts · Retrieval 88.55 · Generation 83.80',
      p_neorag_desc: 'Vietnamese S2B Q&A over 118 official docs using Query Rewriting, Hybrid Retrieval (bge-m3 + BM25), and FastAPI + SSE.',

      p_tp_cat: 'Desktop Software · Open Source',
      p_tp_desc: 'Cloud-free local file transfer at 100 MB/s – 1 GB/s with crash-safe resume, direct chat, floating drop bubble, and Web LAN Hub (QR/PIN) for browsers and phones.',

      p_gnivol_cat: 'Game · Java Core · ProPTIT Club',
      p_gnivol_desc: 'Horror Visual Novel built 100% in Java + LibGDX/OpenGL for ProPTIT Java Core Contest, managed via Scrumban and Linear.',

      p_rm_status: 'In Development',

      p_mind_cat: 'Local AI · Offline',
      p_mind_status: 'In Development',
      mind_chip_6d: '6D Personal Map',
      p_mind_desc: '100% CPU personal AI assistant on Windows (8 GB+ RAM) storing a local 6-dimension context map completely offline.',

      small_proj_title: 'Other & Academic Projects',
      sp_zclremote_desc: 'Low-latency local Wi-Fi/LAN remote desktop control.',
      tag_btl: 'PTIT Project',
      tag_personal: 'Personal / Study',
      tag_ai_wiki: 'AI Knowledge',
      sp_smartparking_desc: 'Smart parking system with a 13-table MySQL 8 schema and web UI.',
      sp_minishop_desc: 'Windows mini shop app packaged standalone without requiring Java.',
      sp_btlpython_desc: 'EPL 2024–2025 player dataset collection, cleaning, and analysis.',
      sp_eduflaw_desc: 'Interactive web app demonstrating common web security flaws.',
      sp_aiatlas_desc: 'Bilingual AI wiki and learning roadmap from Python to LLMs.',
      sp_flappy_desc: 'Flappy Bird Ultimate built with Java and LibGDX.',
      sp_caro_desc: 'Python Gomoku game with board state win-detection logic.',

      skills_title: 'Skills',
      sk_grp_lang: 'Languages',
      sk_grp_tools: 'Tools',
      sk_problem_solving: 'Optimization & Teamwork',

      contact_title: 'Contact',
      btn_copy: 'Copy',
      form_name_label: 'Name',
      form_name_ph: 'Your name...',
      form_contact_label: 'Email',
      form_contact_ph: 'you@domain.com',
      form_msg_label: 'Message',
      form_msg_ph: 'Your message...',
      form_submit_btn: 'Send',
      form_sending: 'Sending...',
      form_sent_ok: 'Message sent successfully. I will get back to you soon.',
      form_sent_fallback: 'Could not send automatically right now. You can open your Email app or copy your message below.',
      form_validation_err: 'Please fill in your name, contact info, and message.',
      form_open_mail: 'Open Email App',
      form_copy_msg: 'Copy Message',

      btn_back_portfolio: 'Back to Portfolio',
      detail_tp_status: 'Official · v1.8.5',
      dt_tp_lede: 'Transfer large files and folders, exchange multiline direct messages, and sync clipboards across local computers, plus a browser Web LAN Hub (PWA) accessible via QR code or 6-digit PIN.',
      dl_tp_auto: 'Download ZCL Teleport v1.8.5',
      dt_tp_dl_heading: 'Download ZCL Teleport by platform',
      dt_tp_dl_note: 'Windows builds are regularly tested on physical hardware. macOS (.dmg) and Linux (.AppImage) packages are built via GitHub Actions.',
      os_tag_tested: 'Hardware Tested',
      os_tag_ci: 'CI Build',
      dl_btn_win_exe: 'Download Installer (.exe · 25.5 MB)',
      dl_btn_win_zip: 'Portable Package (.zip · 33.7 MB)',
      dl_btn_win_cli: 'CLI Package (.zip · 14.9 MB)',
      dl_btn_mac_dmg: 'Download Disk Image (.dmg · 41.1 MB)',
      dl_btn_linux_appimage: 'Download AppImage (72.7 MB)',
      os_tip_mac: 'First launch: right-click the app → choose Open and allow Local Network access.',
      os_tip_linux: 'Make executable with <code>chmod +x</code> and launch directly.',
      dt_tp_gallery_title: 'Real application screenshots',
      dt_features_title: 'Key technical highlights',
      dt_tp_f1_title: 'Crash-safe resume',
      dt_tp_f1_desc: 'If Wi-Fi drops or a machine restarts mid-transfer on multi-GB files, reopening resumes right where it stopped.',
      dt_tp_f2_title: 'Delta-only transfers',
      dt_tp_f2_desc: 'Detects changed blocks when updating large files and transmits only the modified portions.',
      dt_tp_f3_title: 'Floating drop bubble & Watch folders',
      dt_tp_f3_desc: 'Pin an always-on-top drop bubble per device for instant drag-and-drop sending, alongside watched folders and auto-sorting.',
      dt_tp_f4_title: 'Direct chat & Web LAN Hub (PWA)',
      dt_tp_f4_desc: 'Exchange multiline messages and clipboards across PCs, and host a QR/6-digit PIN Web LAN Hub so browsers and phones transfer directly without installing an app.',

      dt_rm_lede: 'Local Wi-Fi/LAN remote desktop application targeting smooth 60 FPS streaming, low-latency input, and one-click emergency disconnect.',
      dt_rm_wip_note: 'Currently in development — downloads will open once ready',
      dt_rm_f1_title: 'Sub-millisecond LAN control',
      dt_rm_f1_desc: 'Direct peer transmission inside your room keeps mouse and keyboard input crisp and responsive.',
      dt_rm_f2_title: 'Adaptive 60 FPS streaming',
      dt_rm_f2_desc: 'Automatically tunes frame clarity to Wi-Fi throughput to maintain smooth 60 FPS motion.',
      dt_rm_f3_title: 'Works offline without Internet',
      dt_rm_f3_desc: 'As long as both PCs share a local network, remote sessions work even during Internet outages.',
      dt_rm_f4_title: 'Explicit consent & panic stop',
      dt_rm_f4_desc: 'Always prompts before granting control and provides an instant one-click disconnect control.',

      dt_mind_lede: 'A 100% CPU-based personal AI assistant for Windows that stores a 6-dimension personal context map completely offline with zero cloud uploads.',
      mind_d1: 'Personal Profile',
      mind_d2: 'Habits',
      mind_d3: 'Schedule',
      mind_d4: 'Relationships',
      mind_d5: 'Personality',
      mind_d6: 'Strengths & Notes',
      dt_mind_f1_title: '6-Dimension Context Map',
      dt_mind_f1_desc: 'Automatically structures profile, habits, schedule, relationships, personality, and personal notes locally.',
      dt_mind_f2_title: '100% CPU Local Inference',
      dt_mind_f2_desc: 'Optimized for everyday computers without a dedicated GPU, running reliably on 8 GB+ RAM.',
      dt_mind_f3_title: 'Continuous conversational memory',
      dt_mind_f3_desc: 'Combines quick initial onboarding with ongoing context updates through daily chats.',
      dt_mind_f4_title: 'Full data ownership',
      dt_mind_f4_desc: 'Zero external servers — inspect, edit, or delete any stored memory entry at any time.',

      faq_heading: 'ZCL Suite FAQ',
      faq_q1: 'How do I handle the Windows SmartScreen prompt on first launch?',
      faq_a1: 'Because independent open-source releases do not carry a commercial code-signing certificate, Windows prompts once. Click "More info", then "Run anyway".',
      faq_q2: 'Why do two PCs on the same Wi-Fi not discover each other?',
      faq_a2: 'Switch the Windows Wi-Fi profile to Private network and allow the app through Windows Defender Firewall on both devices.',
      faq_q3: 'Does any data pass through external servers?',
      faq_a3: 'No. Files, frames, and local context stay strictly within your local network or on your machine.',

      modal_close_btn: 'Close',
      modal_smartscreen_tip: 'If Windows SmartScreen asks for confirmation on first run, click "More info" then "Run anyway".',
      modal_mac_tip: 'On macOS first launch, right-click the app → choose Open and allow Local Network access.',
      modal_linux_tip: 'On Linux, grant execute permission with chmod +x before running the AppImage.',
      modal_btn_download: 'Start Download',
      modal_btn_release: 'View Release on GitHub',

      toast_copied: 'Copied to clipboard.',
      toast_downloading: 'Starting download...'
    }
  };

  const SCREENSHOT_MAP = {
    vi: {
      discovery: 'assets/screenshots/tim-may-moi.png',
      receive: 'assets/screenshots/hoi-nhan-file.png',
      qr: 'assets/screenshots/web-qr-khach.png',
      settings: 'assets/screenshots/tu-dong-hoa-cai-dat.png'
    },
    en: {
      discovery: 'assets/screenshots/en-device-discovery.png',
      receive: 'assets/screenshots/en-receive-prompt.png',
      qr: 'assets/screenshots/en-web-guest.png',
      settings: 'assets/screenshots/en-transfer-settings.png'
    }
  };

  const DOWNLOAD_REGISTRY = {
    teleport: {
      name: 'ZCL Teleport',
      repo: 'Nha-Cong-Dong/zero-cloud-lan-teleport',
      version: 'v1.8.5',
      isLive: true,
      releaseUrl: 'https://github.com/Nha-Cong-Dong/zero-cloud-lan-teleport/releases/latest',
      files: {
        exe: {
          name: 'teleport-setup-1.8.5-x64.exe',
          size: '25.5 MB',
          osLabel: 'Windows 10/11',
          url: 'https://github.com/Nha-Cong-Dong/zero-cloud-lan-teleport/releases/download/v1.8.5/teleport-setup-1.8.5-x64.exe'
        },
        zip: {
          name: 'teleport-gui-1.8.5-windows-x64.zip',
          size: '33.7 MB',
          osLabel: 'Windows 10/11 (Portable)',
          url: 'https://github.com/Nha-Cong-Dong/zero-cloud-lan-teleport/releases/download/v1.8.5/teleport-gui-1.8.5-windows-x64.zip'
        },
        cli: {
          name: 'teleport-cli-1.8.5-windows-x64.zip',
          size: '14.9 MB',
          osLabel: 'Windows CLI',
          url: 'https://github.com/Nha-Cong-Dong/zero-cloud-lan-teleport/releases/download/v1.8.5/teleport-cli-1.8.5-windows-x64.zip'
        },
        dmg: {
          name: 'Teleport-1.8.5-macOS.dmg',
          size: '41.1 MB',
          osLabel: 'macOS',
          url: 'https://github.com/Nha-Cong-Dong/zero-cloud-lan-teleport/releases/download/v1.8.5/Teleport-1.8.5-macOS.dmg'
        },
        appimage: {
          name: 'Teleport-1.8.5-x86_64.AppImage',
          size: '72.7 MB',
          osLabel: 'Linux (x86_64)',
          url: 'https://github.com/Nha-Cong-Dong/zero-cloud-lan-teleport/releases/download/v1.8.5/Teleport-1.8.5-x86_64.AppImage'
        }
      }
    },
    remote: {
      name: 'ZCL Remote',
      repo: 'tungkernel/zcl-hub',
      version: 'dev',
      isLive: false,
      releaseUrl: 'https://github.com/tungkernel/zcl-hub',
      files: {}
    }
  };

  let currentLang = 'vi';
  let currentDownloadTarget = { app: 'teleport', format: 'exe' };
  let lastFormattedContactMessage = '';
  let heroRoleTimer = null;
  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ----------------------------------------------------------------
  // 2. TOAST & CLIPBOARD UTILITIES
  // ----------------------------------------------------------------
  function showToast(msg) {
    const toast = document.getElementById('toastMsg');
    const textEl = document.getElementById('toastText');
    if (!toast || !textEl) return;
    textEl.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(i18n[currentLang].toast_copied);
    } catch (err) {
      showToast(text);
    }
  }

  // ----------------------------------------------------------------
  // 3. LANGUAGE, THEME & ECO MODE
  // ----------------------------------------------------------------
  function updateScreenshotsForLanguage(lang) {
    const map = SCREENSHOT_MAP[lang] || SCREENSHOT_MAP.vi;
    document.querySelectorAll('.lang-screenshot[data-shot]').forEach((img) => {
      const key = img.getAttribute('data-shot');
      if (map[key]) img.src = map[key];
    });
  }

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    localStorage.setItem('lufinn_lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = i18n[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
    });

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    document.title = currentLang === 'en'
      ? 'Lufinn — Nguyen Hoang Tung · 3rd-Year Student at PTIT'
      : 'Lufinn — Nguyễn Hoàng Tùng · Sinh viên năm 3 PTIT';

    updateScreenshotsForLanguage(currentLang);
    refreshTeleportVersionUI();
    restartHeroTypewriters();
  }

  // ----------------------------------------------------------------
  // 4. VIEW NAVIGATION, HASH ROUTING & SCROLL-SPY
  // ----------------------------------------------------------------
  function showPortfolioView(scrollTargetId) {
    const portfolio = document.getElementById('portfolioView');
    const detail = document.getElementById('zclDetailView');
    if (portfolio) portfolio.classList.add('active');
    if (detail) detail.classList.remove('active');

    if (scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function showZclDetail(appKey, updateHash = true) {
    const valid = ['teleport', 'remote', 'mind'].includes(appKey) ? appKey : 'teleport';
    const portfolio = document.getElementById('portfolioView');
    const detail = document.getElementById('zclDetailView');
    if (portfolio) portfolio.classList.remove('active');
    if (detail) detail.classList.add('active');

    document.querySelectorAll('#zclDetailView .detail-panel').forEach((panel) => {
      panel.classList.remove('active');
    });
    const cap = valid.charAt(0).toUpperCase() + valid.slice(1);
    const activePanel = document.getElementById(`zclPanel${cap}`);
    if (activePanel) activePanel.classList.add('active');

    document.querySelectorAll('.detail-switch-btn[data-zcl-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-zcl-tab') === valid);
    });

    if (updateHash) {
      history.replaceState(null, '', `#apps/${valid}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHashRoute(rawHash) {
    const clean = (rawHash || '').replace(/^#/, '').toLowerCase();
    if (clean.startsWith('apps/')) {
      showZclDetail(clean.split('/')[1], false);
      return;
    }
    if (clean === 'apps' || clean === 'download') {
      showZclDetail('teleport', false);
      return;
    }
    if (clean === 'faq') {
      showZclDetail('teleport', false);
      const faqEl = document.getElementById('zclFaqBlock');
      if (faqEl) setTimeout(() => faqEl.scrollIntoView({ behavior: 'smooth' }), 60);
      return;
    }
    if (['about', 'projects', 'skills', 'contact'].includes(clean)) {
      showPortfolioView(clean);
      return;
    }
    showPortfolioView(null);
  }

  function initNavigationAndScrollSpy() {
    const drawer = document.getElementById('mobileNavDrawer');
    const menuBtn = document.getElementById('mobileMenuBtn');

    function closeMobileMenu() {
      if (drawer) drawer.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.querySelectorAll('[data-nav], [data-scroll-target], #brandHomeLink, #footerBrandLink').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        if (!href.startsWith('#')) return;
        e.preventDefault();
        closeMobileMenu();
        const targetId = href.replace(/^#/, '');
        if (targetId === 'home') {
          history.replaceState(null, '', '#home');
          showPortfolioView(null);
        } else {
          history.replaceState(null, '', `#${targetId}`);
          showPortfolioView(targetId);
        }
      });
    });

    document.querySelectorAll('[data-open-zcl]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileMenu();
        showZclDetail(el.getAttribute('data-open-zcl'), true);
      });
    });

    document.querySelectorAll('.detail-switch-btn[data-zcl-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showZclDetail(btn.getAttribute('data-zcl-tab'), true);
      });
    });

    const btnBack = document.getElementById('btnBackPortfolio');
    if (btnBack) {
      btnBack.addEventListener('click', () => {
        history.replaceState(null, '', '#projects');
        showPortfolioView('projects');
      });
    }

    // Scroll-spy for Portfolio sections
    const sections = ['about', 'projects', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            document.querySelectorAll('[data-nav]').forEach((navEl) => {
              navEl.classList.toggle('active', navEl.getAttribute('data-nav') === id);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // Bidirectional reveal animations (triggers when scrolling down AND up)
    initBidirectionalReveal();

    window.addEventListener('hashchange', () => handleHashRoute(window.location.hash));
    if (window.location.hash) {
      handleHashRoute(window.location.hash);
    }
  }

  // ----------------------------------------------------------------
  // 4B. PAGE OPENING INTRO, SCROLL PROGRESS, BIDIRECTIONAL REVEAL & TYPEWRITER
  // ----------------------------------------------------------------
  function initPageIntro() {
    const intro = document.getElementById('pageIntro');
    if (prefersReducedMotion()) {
      document.body.classList.add('site-loaded');
      if (intro) intro.remove();
      return;
    }

    const revealSite = () => {
      if (document.body.classList.contains('site-loaded')) return;
      document.body.classList.add('site-loaded');
      if (intro) {
        setTimeout(() => {
          intro.style.display = 'none';
        }, 1350);
      }
    };

    setTimeout(revealSite, 1150);
    window.addEventListener('load', () => setTimeout(revealSite, 550), { once: true });
  }

  function initSelectionClearOnOutsideClick() {
    const selectableSelector =
      'input, textarea, [contenteditable="true"], .channel-val, .modal-file-box, .os-tip code, .form-status';
    document.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest && e.target.closest(selectableSelector)) return;
      const sel = window.getSelection ? window.getSelection() : null;
      if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
        sel.removeAllRanges();
      }
    });
  }

  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');
    if (!bar && !header) return;
    let ticking = false;

    function updateProgress() {
      ticking = false;
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      if (bar) {
        const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
        bar.style.transform = `scaleX(${ratio})`;
      }
      if (header) {
        header.classList.toggle('is-scrolled', scrollTop > 24);
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  function tokenizeHtmlForTyping(html) {
    const tokens = [];
    let i = 0;
    while (i < html.length) {
      if (html[i] === '<') {
        const closeIdx = html.indexOf('>', i);
        if (closeIdx !== -1) {
          tokens.push({ isTag: true, value: html.slice(i, closeIdx + 1) });
          i = closeIdx + 1;
          continue;
        }
      }
      if (html[i] === '&') {
        const semiIdx = html.indexOf(';', i);
        if (semiIdx !== -1 && semiIdx - i <= 10) {
          tokens.push({ isTag: false, value: html.slice(i, semiIdx + 1) });
          i = semiIdx + 1;
          continue;
        }
      }
      tokens.push({ isTag: false, value: html[i] });
      i += 1;
    }
    return tokens;
  }

  function runOneShotTypewriter(el, rawHtml, speed = 32) {
    if (!el) return;
    if (el._typeTimer) {
      clearTimeout(el._typeTimer);
      el._typeTimer = null;
    }
    if (prefersReducedMotion()) {
      el.innerHTML = rawHtml;
      el.classList.remove('is-typing');
      return;
    }

    // Reserve current rendered height to prevent vertical layout shift while typing
    el.innerHTML = rawHtml;
    const lockedHeight = el.offsetHeight;
    if (lockedHeight > 0) {
      el.style.minHeight = `${lockedHeight}px`;
    }

    const tokens = tokenizeHtmlForTyping(rawHtml);
    el.classList.add('is-typing');
    el.innerHTML = '';

    let idx = 0;
    let output = '';

    function step() {
      while (idx < tokens.length && tokens[idx].isTag) {
        output += tokens[idx].value;
        idx += 1;
      }
      if (idx < tokens.length) {
        output += tokens[idx].value;
        idx += 1;
      }
      while (idx < tokens.length && tokens[idx].isTag) {
        output += tokens[idx].value;
        idx += 1;
      }

      el.innerHTML = output;

      if (idx < tokens.length) {
        el._typeTimer = setTimeout(step, speed);
      } else {
        el._typeTimer = setTimeout(() => {
          el.classList.remove('is-typing');
          el.style.minHeight = '';
          el._typeTimer = null;
        }, 380);
      }
    }

    el._typeTimer = setTimeout(step, 100);
  }

  function startHeroRoleTypewriter(startDelay = 720) {
    const el = document.getElementById('heroRoleType');
    if (!el) return;
    if (heroRoleTimer) {
      clearTimeout(heroRoleTimer);
      heroRoleTimer = null;
    }

    const text = (i18n[currentLang] && i18n[currentLang].hero_role) || el.textContent || '';
    if (prefersReducedMotion()) {
      el.textContent = text;
      return;
    }

    el.textContent = '';
    let idx = 0;

    function step() {
      idx += 1;
      el.textContent = text.slice(0, idx);
      if (idx < text.length) {
        heroRoleTimer = setTimeout(step, 42);
      } else {
        heroRoleTimer = null;
      }
    }

    heroRoleTimer = setTimeout(step, startDelay);
  }

  function restartHeroTypewriters(startDelay) {
    const isLoaded = document.body.classList.contains('site-loaded');
    const roleDelay = typeof startDelay === 'number' ? startDelay : isLoaded ? 220 : 1050;
    startHeroRoleTypewriter(roleDelay);
  }

  function initBidirectionalReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    document.querySelectorAll('.type-on-reveal').forEach((el) => {
      if (!el.dataset.origHtml) {
        el.dataset.origHtml = el.innerHTML.trim();
      }
    });

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.remove('reveal-from-top');
            el.classList.add('is-visible');

            const typeTargets = el.matches('.type-on-reveal')
              ? [el]
              : Array.from(el.querySelectorAll('.type-on-reveal'));
            typeTargets.forEach((target) => {
              const key = target.getAttribute('data-i18n');
              const speed = Number(target.getAttribute('data-type-speed')) || 32;
              const targetHtml =
                (key && i18n[currentLang] && i18n[currentLang][key]) ||
                target.dataset.origHtml ||
                target.innerHTML;
              runOneShotTypewriter(target, targetHtml, speed);
            });
          } else {
            el.classList.remove('is-visible');
            if (entry.boundingClientRect.top < 0) {
              el.classList.add('reveal-from-top');
            } else {
              el.classList.remove('reveal-from-top');
            }
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    reveals.forEach((el) => revObs.observe(el));

    // Re-type hero role softly when user scrolls back up to Hero
    const heroSection = document.getElementById('home');
    if (heroSection) {
      let heroWasLeft = false;
      const heroObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              heroWasLeft = true;
            } else if (heroWasLeft) {
              heroWasLeft = false;
              startHeroRoleTypewriter(200);
            }
          });
        },
        { threshold: 0.15 }
      );
      heroObs.observe(heroSection);
    }
  }

  // ----------------------------------------------------------------
  // 5. PROJECT FILTERING
  // ----------------------------------------------------------------
  function initProjectFilter() {
    const buttons = document.querySelectorAll('.filter-pill[data-filter]');
    const cards = document.querySelectorAll('.project-featured-card[data-category]');
    const track = document.getElementById('featuredTrack');
    if (!buttons.length || !cards.length) return;

    let filterTimer = null;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.toggle('active', b === btn));

        if (filterTimer) {
          clearTimeout(filterTimer);
          filterTimer = null;
        }

        const applyFilter = () => {
          let visibleIndex = 0;
          cards.forEach((card) => {
            const cat = card.getAttribute('data-category');
            const visible = filter === 'all' || cat === filter;
            card.classList.remove('card-leaving', 'card-entering');
            card.classList.toggle('hidden-by-filter', !visible);
            if (visible) {
              card.classList.add('is-visible');
              card.style.setProperty('--enter-stagger', `${visibleIndex * 130}ms`);
              void card.offsetWidth;
              card.classList.add('card-entering');
              visibleIndex += 1;
            }
          });
          if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
        };

        if (prefersReducedMotion()) {
          applyFilter();
          return;
        }

        // Smooth leave animation for currently visible cards before switching
        let hasLeaving = false;
        cards.forEach((card) => {
          if (!card.classList.contains('hidden-by-filter')) {
            card.classList.remove('card-entering');
            card.classList.add('card-leaving');
            hasLeaving = true;
          }
        });

        if (hasLeaving) {
          filterTimer = setTimeout(applyFilter, 440);
        } else {
          applyFilter();
        }
      });
    });
  }

  function initHorizontalScrollTracks() {
    const cancelWheelMap = new WeakMap();

    document.querySelectorAll('.scroll-track').forEach((track) => {
      let targetScroll = track.scrollLeft;
      let rafId = 0;

      function cancelAnim() {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
      cancelWheelMap.set(track, cancelAnim);

      function animate() {
        const diff = targetScroll - track.scrollLeft;
        if (Math.abs(diff) < 0.5) {
          track.scrollLeft = targetScroll;
          rafId = 0;
          return;
        }
        track.scrollLeft += diff * 0.18;
        rafId = requestAnimationFrame(animate);
      }

      track.addEventListener('pointerdown', cancelAnim);

      track.addEventListener(
        'wheel',
        (e) => {
          if (track.scrollWidth <= track.clientWidth + 1) return;
          if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

          const maxScroll = track.scrollWidth - track.clientWidth;
          if (!rafId) targetScroll = track.scrollLeft;

          const scrollingRight = e.deltaY > 0 && targetScroll < maxScroll - 1;
          const scrollingLeft = e.deltaY < 0 && targetScroll > 1;

          if (scrollingRight || scrollingLeft) {
            e.preventDefault();
            const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
            targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + delta * 1.25));
            if (!rafId) rafId = requestAnimationFrame(animate);
          }
        },
        { passive: false }
      );
    });

    document.querySelectorAll('[data-scroll-track][data-scroll-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const trackId = btn.getAttribute('data-scroll-track');
        const dir = Number(btn.getAttribute('data-scroll-dir')) || 1;
        const track = document.getElementById(trackId);
        if (!track) return;
        const cancelAnim = cancelWheelMap.get(track);
        if (cancelAnim) cancelAnim();
        const step = Math.max(280, Math.round(track.clientWidth * 0.78));
        track.scrollBy({ left: dir * step, behavior: 'smooth' });
      });
    });
  }

  // ----------------------------------------------------------------
  // 6. ZCL MULTI-PLATFORM DOWNLOADS & GITHUB RELEASES SYNC
  // ----------------------------------------------------------------
  function detectUserTeleportFormat() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const platform = (navigator.platform || '').toLowerCase();
    if (platform.includes('mac') || ua.includes('macintosh')) return 'dmg';
    if (platform.includes('linux') || (ua.includes('linux') && !ua.includes('android'))) return 'appimage';
    return 'exe';
  }

  function formatFileSize(bytes) {
    if (!bytes || bytes <= 0) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function refreshTeleportVersionUI() {
    const tp = DOWNLOAD_REGISTRY.teleport;
    const isVi = currentLang === 'vi';
    const cardVer = document.getElementById('cardTpVersion');
    if (cardVer) cardVer.textContent = tp.version;

    document.querySelectorAll('[data-i18n="btn_detail_download_tp"]').forEach((el) => {
      el.textContent = isVi ? `Chi tiết & Tải ${tp.version}` : `Details & Download ${tp.version}`;
    });

    const statusPill = document.getElementById('detailTpStatusPill');
    if (statusPill) statusPill.textContent = isVi ? `Chính thức · ${tp.version}` : `Official · ${tp.version}`;

    const autoBtn = document.getElementById('detailTpAutoDownload');
    if (autoBtn) {
      const fmt = detectUserTeleportFormat();
      const suffix = fmt === 'dmg' ? ' (macOS)' : fmt === 'appimage' ? ' (Linux)' : '';
      autoBtn.textContent = isVi
        ? `Tải ZCL Teleport ${tp.version}${suffix}`
        : `Download ZCL Teleport ${tp.version}${suffix}`;
    }

    const winMeta = document.getElementById('tpWinMeta');
    const macMeta = document.getElementById('tpMacMeta');
    const linuxMeta = document.getElementById('tpLinuxMeta');
    if (winMeta) winMeta.textContent = `${tp.version} · 64-bit`;
    if (macMeta) macMeta.textContent = `${tp.version} · .dmg`;
    if (linuxMeta) linuxMeta.textContent = `${tp.version} · AppImage`;

    const sizeLabels = [
      ['dl_btn_win_exe', tp.files.exe && tp.files.exe.size, (s) => `Tải bộ cài (.exe · ${s})`, (s) => `Download Installer (.exe · ${s})`],
      ['dl_btn_win_zip', tp.files.zip && tp.files.zip.size, (s) => `Bản chạy ngay (.zip · ${s})`, (s) => `Portable Package (.zip · ${s})`],
      ['dl_btn_win_cli', tp.files.cli && tp.files.cli.size, (s) => `Bản dòng lệnh CLI (.zip · ${s})`, (s) => `CLI Package (.zip · ${s})`],
      ['dl_btn_mac_dmg', tp.files.dmg && tp.files.dmg.size, (s) => `Tải ảnh đĩa (.dmg · ${s})`, (s) => `Download Disk Image (.dmg · ${s})`],
      ['dl_btn_linux_appimage', tp.files.appimage && tp.files.appimage.size, (s) => `Tải AppImage (${s})`, (s) => `Download AppImage (${s})`]
    ];
    sizeLabels.forEach(([key, size, viFmt, enFmt]) => {
      if (!size) return;
      const el = document.querySelector(`[data-i18n="${key}"]`);
      if (el) el.textContent = isVi ? viFmt(size) : enFmt(size);
    });
  }

  async function syncReleasesFromGitHub() {
    try {
      const res = await fetch(`https://api.github.com/repos/${DOWNLOAD_REGISTRY.teleport.repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.tag_name || !Array.isArray(data.assets)) return;

      const tp = DOWNLOAD_REGISTRY.teleport;
      tp.version = data.tag_name;
      tp.releaseUrl = data.html_url || tp.releaseUrl;

      data.assets.forEach((asset) => {
        const name = asset.name || '';
        const lower = name.toLowerCase();
        const size = formatFileSize(asset.size);
        if (lower.endsWith('.exe')) {
          tp.files.exe = { ...tp.files.exe, name, size, url: asset.browser_download_url };
        } else if (lower.includes('-gui-') && lower.endsWith('.zip')) {
          tp.files.zip = { ...tp.files.zip, name, size, url: asset.browser_download_url };
        } else if (lower.includes('-cli-') && lower.endsWith('.zip')) {
          tp.files.cli = { ...tp.files.cli, name, size, url: asset.browser_download_url };
        } else if (lower.endsWith('.dmg')) {
          tp.files.dmg = { ...tp.files.dmg, name, size, url: asset.browser_download_url };
        } else if (lower.endsWith('.appimage')) {
          tp.files.appimage = { ...tp.files.appimage, name, size, url: asset.browser_download_url };
        }
      });
      refreshTeleportVersionUI();
    } catch (e) {
      // Offline fallback uses built-in registry
    }
  }

  function triggerDirectFileDownload(appKey, format) {
    const entry = DOWNLOAD_REGISTRY[appKey];
    if (!entry || !entry.isLive || !entry.files[format]) return;
    const file = entry.files[format];
    const a = document.createElement('a');
    a.href = file.url;
    a.download = file.name;
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(i18n[currentLang].toast_downloading);
  }

  function initDownloadModal() {
    const modal = document.getElementById('downloadModal');
    const btnClose = document.getElementById('btnModalClose');
    const btnTrigger = document.getElementById('btnTriggerDownload');
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDesc');
    const nameEl = document.getElementById('modalFileName');
    const sizeEl = document.getElementById('modalFileSize');
    const tipEl = document.getElementById('modalPlatformTip');
    const githubEl = document.getElementById('modalGithubLink');

    if (!modal) return;

    function openModal(appKey, rawFormat) {
      const entry = DOWNLOAD_REGISTRY[appKey];
      if (!entry || !entry.isLive) return;
      const format = rawFormat === 'auto' ? detectUserTeleportFormat() : rawFormat;
      const file = entry.files[format] || entry.files.exe;
      if (!file) return;

      currentDownloadTarget = { app: appKey, format };
      const isVi = currentLang === 'vi';

      if (titleEl) titleEl.textContent = isVi ? `Tải ${entry.name}` : `Download ${entry.name}`;
      if (descEl) descEl.textContent = `${entry.version} · ${file.osLabel}`;
      if (nameEl) nameEl.textContent = file.name;
      if (sizeEl) sizeEl.textContent = file.size;
      if (githubEl) githubEl.href = entry.releaseUrl;

      if (tipEl) {
        const tipKey = format === 'dmg' ? 'modal_mac_tip' : format === 'appimage' ? 'modal_linux_tip' : 'modal_smartscreen_tip';
        tipEl.setAttribute('data-i18n', tipKey);
        tipEl.textContent = i18n[currentLang][tipKey];
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.btn-open-download').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-app'), btn.getAttribute('data-format') || 'exe');
      });
    });

    if (btnClose) btnClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    if (btnTrigger) {
      btnTrigger.addEventListener('click', () => {
        triggerDirectFileDownload(currentDownloadTarget.app, currentDownloadTarget.format);
        closeModal();
      });
    }
  }

  // ----------------------------------------------------------------
  // 7. CONTACT FORM (FormSubmit AJAX + Mailto / Copy Fallback)
  // ----------------------------------------------------------------
  function initContactForm() {
    const copyEmailBtn = document.getElementById('btnCopyEmail');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => copyToClipboard('hoangtungcnh@gmail.com'));
    }

    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('cfName');
    const contactInput = document.getElementById('cfContact');
    const msgInput = document.getElementById('cfMessage');
    const submitBtn = document.getElementById('cfSubmitBtn');
    const submitText = document.getElementById('cfSubmitText');
    const statusBox = document.getElementById('cfStatusBox');
    const statusText = document.getElementById('cfStatusText');
    const mailFallback = document.getElementById('cfMailFallback');
    const copyMsgBtn = document.getElementById('cfCopyMsg');

    if (!form) return;

    if (copyMsgBtn) {
      copyMsgBtn.addEventListener('click', () => {
        if (lastFormattedContactMessage) copyToClipboard(lastFormattedContactMessage);
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (nameInput.value || '').trim();
      const contact = (contactInput.value || '').trim();
      const message = (msgInput.value || '').trim();

      if (!name || !contact || !message) {
        showToast(i18n[currentLang].form_validation_err);
        return;
      }

      lastFormattedContactMessage = `From: ${name}\nContact: ${contact}\n\n${message}`;
      const mailSubject = encodeURIComponent(`[Lufinn Portfolio] Message from ${name}`);
      const mailBody = encodeURIComponent(lastFormattedContactMessage);
      if (mailFallback) {
        mailFallback.href = `mailto:hoangtungcnh@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      }

      submitBtn.disabled = true;
      if (submitText) submitText.textContent = i18n[currentLang].form_sending;

      try {
        const res = await fetch('https://formsubmit.co/ajax/hoangtungcnh@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            contact,
            message,
            _subject: `[Lufinn Portfolio] ${name}`,
            _template: 'table'
          })
        });

        if (res.ok) {
          statusText.textContent = i18n[currentLang].form_sent_ok;
          statusBox.classList.add('show');
          form.reset();
        } else {
          throw new Error('Request rejected');
        }
      } catch (err) {
        statusText.textContent = i18n[currentLang].form_sent_fallback;
        statusBox.classList.add('show');
      } finally {
        submitBtn.disabled = false;
        if (submitText) submitText.textContent = i18n[currentLang].form_submit_btn;
      }
    });
  }

  // ----------------------------------------------------------------
  // 8. SERVICE WORKER REGISTRATION & BOOTSTRAP
  // ----------------------------------------------------------------
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !reloaded) {
          reloaded = true;
          window.location.reload();
        }
      });
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lufinn_lang');
    const browserLang = (navigator.language || 'vi').toLowerCase().startsWith('en') ? 'en' : 'vi';

    setLanguage(savedLang || browserLang);

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
    });

    initPageIntro();
    initScrollProgress();
    initSelectionClearOnOutsideClick();
    initNavigationAndScrollSpy();
    initProjectFilter();
    initHorizontalScrollTracks();
    initDownloadModal();
    initContactForm();
    syncReleasesFromGitHub();
    registerServiceWorker();
  });
})();
