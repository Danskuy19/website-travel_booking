/* ===================================================
   DATA.JS — Shared dummy datasets (ES6 module)
   Note: this file is an addition to the requested folder
   structure so destination/hotel data isn't duplicated
   across search.js, filter.js, gallery.js, booking.js.
   =================================================== */

export const destinations = [
  { id: 'dest-bali', city: 'Bali', country: 'Indonesia', price: 1200000, rating: 4.8, reviews: 2140, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', badge: 'Populer' },
  { id: 'dest-jogja', city: 'Yogyakarta', country: 'Indonesia', price: 850000, rating: 4.7, reviews: 1523, image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80', badge: 'Trending' },
  { id: 'dest-bangkok', city: 'Bangkok', country: 'Thailand', price: 1750000, rating: 4.6, reviews: 3210, image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80', badge: 'Populer' },
  { id: 'dest-tokyo', city: 'Tokyo', country: 'Jepang', price: 4200000, rating: 4.9, reviews: 5120, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', badge: 'Best Seller' },
  { id: 'dest-paris', city: 'Paris', country: 'Prancis', price: 6800000, rating: 4.8, reviews: 4310, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', badge: 'Romantis' },
  { id: 'dest-singapore', city: 'Singapura', country: 'Singapura', price: 2100000, rating: 4.7, reviews: 2870, image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80', badge: 'Trending' },
  { id: 'dest-seoul', city: 'Seoul', country: 'Korea Selatan', price: 3600000, rating: 4.7, reviews: 1980, image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80', badge: 'Populer' },
  { id: 'dest-labuanbajo', city: 'Labuan Bajo', country: 'Indonesia', price: 1550000, rating: 4.9, reviews: 980, image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&q=80', badge: 'Hidden Gem' },
];

export const hotels = [
  { id: 'hotel-1', name: 'The Azure Bali Resort', destinationId: 'dest-bali', city: 'Bali', stars: 5, price: 1850000, facilities: ['wifi', 'pool', 'breakfast', 'parking'], image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80' },
  { id: 'hotel-2', name: 'Jogja Heritage Hotel', destinationId: 'dest-jogja', city: 'Yogyakarta', stars: 4, price: 620000, facilities: ['wifi', 'breakfast'], image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80' },
  { id: 'hotel-3', name: 'Bangkok Riverside Suites', destinationId: 'dest-bangkok', city: 'Bangkok', stars: 4, price: 980000, facilities: ['wifi', 'pool', 'parking'], image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80' },
  { id: 'hotel-4', name: 'Shibuya Sky Hotel', destinationId: 'dest-tokyo', city: 'Tokyo', stars: 5, price: 2450000, facilities: ['wifi', 'breakfast', 'pet'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80' },
  { id: 'hotel-5', name: 'Le Marais Boutique', destinationId: 'dest-paris', city: 'Paris', stars: 5, price: 3200000, facilities: ['wifi', 'breakfast'], image: 'https://images.unsplash.com/photo-1541971297127-8c2ceecd6221?w=800&q=80' },
  { id: 'hotel-6', name: 'Marina Bay Comfort Inn', destinationId: 'dest-singapore', city: 'Singapura', stars: 4, price: 1450000, facilities: ['wifi', 'pool', 'breakfast', 'parking'], image: 'https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80' },
  { id: 'hotel-7', name: 'Gangnam Central Hotel', destinationId: 'dest-seoul', city: 'Seoul', stars: 4, price: 1350000, facilities: ['wifi', 'breakfast'], image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80' },
  { id: 'hotel-8', name: 'Komodo Bay Lodge', destinationId: 'dest-labuanbajo', city: 'Labuan Bajo', stars: 3, price: 780000, facilities: ['wifi', 'pet'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80' },
];

export const testimonials = [
  { name: 'Andi Pratama', country: 'Indonesia', rating: 5, avatar: 'https://randomuser.me/api/portraits/men/32.jpg', quote: 'Proses booking sangat mudah dan harga hotel jauh lebih murah dibanding aplikasi lain yang biasa saya pakai.' },
  { name: 'Sarah Chen', country: 'Singapura', rating: 5, avatar: 'https://randomuser.me/api/portraits/women/44.jpg', quote: 'Tampilan websitenya premium dan cepat, saya suka fitur pencarian yang langsung menyarankan destinasi.' },
  { name: 'Kenji Watanabe', country: 'Jepang', rating: 4, avatar: 'https://randomuser.me/api/portraits/men/62.jpg', quote: 'Customer service responsif dan detail hotel lengkap dengan fasilitas yang sesuai deskripsi.' },
  { name: 'Maria Gomez', country: 'Spanyol', rating: 5, avatar: 'https://randomuser.me/api/portraits/women/68.jpg', quote: 'Paket liburan yang ditawarkan sangat lengkap, dari tiket sampai penginapan sudah termasuk semua.' },
];

export const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700&q=80', caption: 'Pantai Bali' },
  { src: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700&q=80', caption: 'Kota Tokyo' },
  { src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700&q=80', caption: 'Menara Eiffel' },
  { src: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=700&q=80', caption: 'Candi Yogyakarta' },
  { src: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=700&q=80', caption: 'Marina Bay Singapura' },
  { src: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=700&q=80', caption: 'Labuan Bajo' },
  { src: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=700&q=80', caption: 'Seoul Tower' },
  { src: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=700&q=80', caption: 'Wat Arun Bangkok' },
];

export const packages = [
  { id: 'pkg-bali-4d3n', name: 'Bali Escape 4D3N', destinationId: 'dest-bali', duration: '4 Hari 3 Malam', price: 3200000, includes: ['Hotel Bintang 4', 'Tiket Pesawat PP', 'Tur Ubud & Uluwatu', 'Sarapan'], image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80' },
  { id: 'pkg-jogja-3d2n', name: 'Jogja Heritage 3D2N', destinationId: 'dest-jogja', duration: '3 Hari 2 Malam', price: 1850000, includes: ['Hotel Bintang 3', 'Tur Borobudur & Prambanan', 'Sarapan'], image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80' },
  { id: 'pkg-tokyo-5d4n', name: 'Tokyo Explorer 5D4N', destinationId: 'dest-tokyo', duration: '5 Hari 4 Malam', price: 12500000, includes: ['Hotel Bintang 4', 'Tiket Pesawat PP', 'JR Pass 3 Hari', 'Tur Shibuya & Asakusa'], image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80' },
  { id: 'pkg-paris-6d5n', name: 'Paris Romance 6D5N', destinationId: 'dest-paris', duration: '6 Hari 5 Malam', price: 18900000, includes: ['Hotel Bintang 5', 'Tiket Pesawat PP', 'Tur Menara Eiffel & Louvre', 'Cruise Sungai Seine'], image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80' },
  { id: 'pkg-labuanbajo-4d3n', name: 'Komodo Adventure 4D3N', destinationId: 'dest-labuanbajo', duration: '4 Hari 3 Malam', price: 4100000, includes: ['Kapal Phinisi', 'Snorkeling Pink Beach', 'Trekking Pulau Komodo', 'Makan 3x Sehari'], image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&q=80' },
  { id: 'pkg-seoul-5d4n', name: 'Seoul City Trip 5D4N', destinationId: 'dest-seoul', duration: '5 Hari 4 Malam', price: 9800000, includes: ['Hotel Bintang 4', 'Tiket Pesawat PP', 'Tur Gyeongbokgung & Myeongdong'], image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80' },
];

export const faqs = [
  { q: 'Bagaimana cara melakukan pemesanan?', a: 'Pilih destinasi atau hotel, isi form booking, lalu konfirmasi. Riwayat booking akan tersimpan otomatis di perangkat Anda.' },
  { q: 'Apakah pembayaran bisa dicicil?', a: 'Saat ini demo ini belum terhubung ke sistem pembayaran nyata — seluruh data booking hanya tersimpan secara lokal di browser Anda.' },
  { q: 'Bagaimana cara membatalkan pesanan?', a: 'Buka halaman Booking, cari riwayat pemesanan Anda, lalu klik ikon hapus pada baris yang ingin dibatalkan.' },
  { q: 'Apakah harga sudah termasuk pajak?', a: 'Harga yang ditampilkan adalah harga dasar per malam/paket dan belum termasuk pajak layanan.' },
];
