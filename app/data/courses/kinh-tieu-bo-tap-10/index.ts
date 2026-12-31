import { createReadingBook } from '../reading-book'
import c540ChuyenHieuTuSamaTienThanSama from './chuong-xxii-dai-pham/540-chuyen-hieu-tu-sama-tien-than-sama'
import c541ChuyenDaiVuongNimiTienThanNimi from './chuong-xxii-dai-pham/541-chuyen-dai-vuong-nimi-tien-than-nimi'
import c542ChuyenTeSuKhandahalaTienThanKhandahala from './chuong-xxii-dai-pham/542-chuyen-te-su-khandahala-tien-than-khandahala'
import c543ChuyenBacDaiTriBhuridattaTienThanBhuridatta from './chuong-xxii-dai-pham/543-chuyen-bac-dai-tri-bhuridatta-tien-than-bhuridatta'
import c544ChuyenBacDaiTriMahanaradaKassapaTienThan from './chuong-xxii-dai-pham/544-chuyen-bac-dai-tri-mahanarada-kassapa-tien-than'
import c545ChuyenBacDaiTriVoSongTienThanVidhurapandita from './chuong-xxii-dai-pham/545-chuyen-bac-dai-tri-vo-song-tien-than-vidhurapandita'
import c546ChuyenDuongHamViDaiTienThanMahaUmmaggaPhan1 from './chuong-xxii-dai-pham/546-chuyen-duong-ham-vi-dai-tien-than-maha-ummagga-phan-1'
import c546ChuyenDuongHamViDaiTienThanMahaUmmaggaPhan2 from './chuong-xxii-dai-pham/546-chuyen-duong-ham-vi-dai-tien-than-maha-ummagga-phan-2'
import c546ChuyenDuongHamViDaiTienThanMahaUmmaggaPhan3 from './chuong-xxii-dai-pham/546-chuyen-duong-ham-vi-dai-tien-than-maha-ummagga-phan-3'
import c547ChuyenDaiVuongVessantaraTienThanVessantaraPhan1 from './chuong-xxii-dai-pham/547-chuyen-dai-vuong-vessantara-tien-than-vessantara-phan-1'
import c547ChuyenDaiVuongVessantaraTienThanVessantaraPhan2 from './chuong-xxii-dai-pham/547-chuyen-dai-vuong-vessantara-tien-than-vessantara-phan-2'
import c547ChuyenDaiVuongVessantaraTienThanVessantaraPhan3 from './chuong-xxii-dai-pham/547-chuyen-dai-vuong-vessantara-tien-than-vessantara-phan-3'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-10',
    title: 'Kinh Tiểu Bộ – Tập 10',
    excerpt: 'Chuyện Tiền Thân Đức Phật (Jātaka), chuyện 540–547. Việt dịch: Giáo sư Trần Phương Lan.',
    description: 'Kinh Tiểu Bộ – Tập 10 (Khuddaka Nikāya)\n\nViệt dịch: Giáo sư Trần Phương Lan.\n\nTập 10 gồm tám chuyện dài cuối cùng, từ 540 đến 547, trong đó có Chuyện Đường Hầm Vĩ Đại và Chuyện Đại Vương Vessantara.',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Giáo sư Trần Phương Lan',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'jataka', 'tran-phuong-lan', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'chuong-xxii-dai-pham',
      title: 'Chương XXII – Đại Phẩm',
      chapters: [c540ChuyenHieuTuSamaTienThanSama, c541ChuyenDaiVuongNimiTienThanNimi, c542ChuyenTeSuKhandahalaTienThanKhandahala, c543ChuyenBacDaiTriBhuridattaTienThanBhuridatta, c544ChuyenBacDaiTriMahanaradaKassapaTienThan, c545ChuyenBacDaiTriVoSongTienThanVidhurapandita, c546ChuyenDuongHamViDaiTienThanMahaUmmaggaPhan1, c546ChuyenDuongHamViDaiTienThanMahaUmmaggaPhan2, c546ChuyenDuongHamViDaiTienThanMahaUmmaggaPhan3, c547ChuyenDaiVuongVessantaraTienThanVessantaraPhan1, c547ChuyenDaiVuongVessantaraTienThanVessantaraPhan2, c547ChuyenDaiVuongVessantaraTienThanVessantaraPhan3],
    },
  ],
)
