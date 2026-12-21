/**
 * ============================================================================
 * CẤU HÌNH CÁ NHÂN HÓA QUÀ GIÁNG SINH (Chỉnh sửa dễ dàng tại đây!)
 * ============================================================================
 * Bạn chỉ cần thay đổi tên, lời chúc,
 * đường dẫn ảnh và nhạc bên dưới, sau đó đẩy lên GitHub Pages là xong!
 */

const CHRISTMAS_CONFIG = {
  // 1. Thông tin chung
  recipientName: 'Em Yêu',          // Tên hoặc biệt danh của bạn gái (VD: 'Minh Anh', 'Bé Mèo')
  senderName: 'Anh',                // Tên của bạn (VD: 'Tuấn', 'Anh của em')
  year: '2026',                     // Năm Giáng Sinh
  pageTitle: 'Giáng Sinh An Lành Dành Riêng Cho Em 🎄✨',
  headerWish: [
    'Chúc em một mùa Giáng Sinh thật an lành.',
    'Mong nụ cười luôn rạng rỡ trên môi em.',
    'Mọi điều dịu dàng nhất sẽ tìm đến bên em.',
    'Cảm ơn em đã đến và sưởi ấm mùa đông này ✨',
  ],

  // 2. Lời mở đầu hiển thị phía trên & dưới hộp quà 3D
  intro: {
    badge: 'Merry Christmas',
    headline: 'Có một món quà Giáng Sinh đặc biệt dành riêng cho',
    buttonText: 'Bấm vào hộp quà để mở',
  },

  // 3. Lá thư khi mở ngôi sao hoặc xem hết 6 hộp quà
  letter: {
    date: 'Đêm Giáng Sinh an lành · 24/12',
    title: 'Gửi người thương của anh,',
    typeSpeedMs: 36, // Tốc độ gõ chữ (nhỏ hơn = nhanh hơn, mặc định 36ms/ký tự)
    paragraphs: [
      'Vậy là thêm một mùa Giáng Sinh nữa lại về giữa những bông tuyết rơi dịu dàng. Ngoài trời có thể se lạnh, nhưng chỉ cần nghĩ đến nụ cười của em, mọi thứ xung quanh anh bỗng trở nên thật ấm áp.',
      'Anh đã tự tay làm cây thông lấp lánh này dành riêng cho em — mỗi ánh đèn vàng và từng món quà dưới gốc cây đều là một kỷ niệm ngọt ngào của hai đứa mình.',
      'Cảm ơn em vì đã luôn ở bên, lắng nghe, sẻ chia và biến những ngày bình thường nhất trở nên thật đặc biệt. Chúc em một mùa Noel thật bình an, hạnh phúc, luôn rạng rỡ và mãi là em bé đáng yêu nhất trong lòng anh.',
      'Dù mùa đông này hay thật nhiều mùa đông sau nữa, anh vẫn muốn được nắm tay em đi qua tất cả. Yêu em thật nhiều! ❤️',
    ],
    signature: 'Mãi thương em,',
    ps: 'P.S. Em thử chạm vào ngôi sao trên đỉnh cây nhé! ✨',
  },

  // 4. Ảnh kỷ niệm cá nhân hóa (mỗi hộp quà có một ảnh)
  // 👉 CÁCH THAY ẢNH THẬT:
  //    Bước 1: Copy ảnh của hai bạn vào thư mục `assets/photos/` (VD: anh1.jpg, anh2.jpg...)
  //    Bước 2: Đổi `src` bên dưới thành `'assets/photos/anh1.jpg'` và sửa tiêu đề, ngày tháng!
  photos: [
    {
      src: 'assets/photos/photo-2.jpg',
      pos: '50% 34%',
      title: 'Nắng chiều rực rỡ',
      date: 'Khoảnh khắc dịu dàng',
      caption: 'Ánh hoàng hôn có đẹp đến mấy cũng chẳng bằng nụ cười ngọt ngào của em ✨💛',
    },
    {
      src: 'assets/photos/photo-5.jpg',
      pos: '52% 62%',
      title: 'Chiều bình yên bên hồ',
      date: 'Góc nhỏ quen thuộc',
      caption: 'Chỉ cần nhìn thấy em cười rạng rỡ thế này là mọi mệt mỏi đều tan biến hết 🌿❤️',
    },
    {
      src: 'assets/photos/photo-4.jpg',
      pos: '50% 60%',
      title: 'Dưới tán cây xanh mát',
      date: 'Một chiều ngập nắng',
      caption: 'Giữa muôn sắc hoa nở rộ, em vẫn luôn là điều xinh đẹp và đáng yêu nhất 🌸✨',
    },
    {
      src: 'assets/photos/photo-1.jpg',
      pos: '46% 62%',
      title: 'Phút giây thảnh thơi',
      date: 'Bên hàng ghế gỗ',
      caption: 'Lưu giữ lại một buổi chiều thật nhẹ nhàng, bình yên và ấm áp 🍃💛',
    },
    {
      src: 'assets/photos/photo-3.jpg',
      pos: '50% 66%',
      title: 'Dạo bước cuối chiều',
      date: 'Phố lên nắng nhẹ',
      caption: 'Mong rằng trên mọi con đường em đi qua sẽ luôn đầy ắp niềm vui và hạnh phúc 🎄❤️',
    },
  ],

  // 5. Trò chơi mở hộp quà may mắn dưới gốc cây (xáo trộn ngẫu nhiên vào 6 hộp quà)
  luckyPrizes: [
    {
      type: 'win',
      icon: '🍲',
      badge: '🎉 TRÚNG THƯỞNG LỚN!',
      title: '1 Bữa Lẩu / Nướng Thả Ga',
      desc: 'Voucher 1 bữa lẩu hoặc nướng cực đã — em chọn quán, anh lo trọn hóa đơn nhé! 🔥🥢',
    },
    {
      type: 'win',
      icon: '☕',
      badge: '✨ QUÀ NGỌT NGÀO!',
      title: '1 Chầu Cà Phê / Trà Sữa',
      desc: 'Một buổi cà phê chill hoặc ly trà sữa full topping dành riêng cho em bất cứ lúc nào! 🧋💛',
    },
    {
      type: 'miss',
      icon: '🍀',
      badge: '😜 SUÝT TRÚNG RỒI!',
      title: 'Chúc May Mắn Lần Sau!',
      desc: 'Hộp này chỉ chứa đầy tuyết rơi và một lời chúc Giáng Sinh bình an thôi nè — thử mở hộp khác nha! ❄️',
    },
    {
      type: 'win',
      icon: '🎬',
      badge: '🎟️ VÉ HẸN HÒ!',
      title: '1 Buổi Xem Phim + Bắp Nước',
      desc: 'Combo vé xem phim kèm bắp rang bơ và nước ngọt — em toàn quyền chọn phim nhé! 🍿❤️',
    },
    {
      type: 'miss',
      icon: '🎄',
      badge: '🤭 HỤT XÍU THÔI!',
      title: 'Chúc May Mắn Lần Sau!',
      desc: 'Hộp này chưa trúng thưởng... nhưng vẫn gửi tặng em một cái ôm thật ấm áp đêm Noel nha! 🤗✨',
    },
    {
      type: 'jackpot',
      icon: '👑',
      badge: '🌟 GIẢI ĐẶC BIỆT!',
      title: '1 Điều Ước Tự Chọn',
      desc: 'Em được tự chọn 1 món quà nhỏ hoặc 1 buổi đi chơi bất kỳ — có hiệu lực trọn mùa đông này! 💝',
    },
  ],

  // 6. Lời chúc bất ngờ khi bấm vào ngôi sao trên đỉnh cây thông
  starWish: 'Ước gì mọi điều dịu dàng và tốt đẹp nhất trên thế giới này đều sẽ tìm đến bên em ⭐❤️',

  // 6. Nhạc nền Giáng Sinh
  // 👉 CÁCH DÙNG NHẠC MP3 RIÊNG (VD: Last Christmas, All I Want for Christmas...):
  //    Copy file nhạc vào `assets/music/` rồi điền đường dẫn bên dưới.
  //    Nếu để trống `''`, web sẽ tự động phát giai điệu Hộp Nhạc Giáng Sinh cực êm ái!
  music: {
    customAudioUrl: 'assets/music/christmas.mp3', // VD: 'assets/music/christmas.mp3'
    customTrackTitle: 'Giáng Sinh Đã Đến Rồi',
    defaultVolume: 0.55,
  },
};


