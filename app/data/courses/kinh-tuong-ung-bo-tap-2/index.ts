import { createReadingBook } from '../reading-book'
import c12IPhamPhatDa from './12-tuong-ung-nhan-duyen/12-i-pham-phat-da'
import c12IiPhamDoAn from './12-tuong-ung-nhan-duyen/12-ii-pham-do-an'
import c12IiiPhamMuoiLuc from './12-tuong-ung-nhan-duyen/12-iii-pham-muoi-luc'
import c12IvPhamKalaraViSatDeLi from './12-tuong-ung-nhan-duyen/12-iv-pham-kalara-vi-sat-de-li'
import c12VPhamGiaChuThuNam from './12-tuong-ung-nhan-duyen/12-v-pham-gia-chu-thu-nam'
import c12ViPhamCay from './12-tuong-ung-nhan-duyen/12-vi-pham-cay'
import c12ViiDaiPhamThuBay from './12-tuong-ung-nhan-duyen/12-vii-dai-pham-thu-bay'
import c12ViiiSaMonBaLaMonPhamThuTam from './12-tuong-ung-nhan-duyen/12-viii-sa-mon-ba-la-mon-pham-thu-tam'
import c12IxTrungLuocPham from './12-tuong-ung-nhan-duyen/12-ix-trung-luoc-pham'
import c13TuongUngMinhKien from './13-tuong-ung-minh-kien/13-tuong-ung-minh-kien'
import c14IPhamSaiBiet from './14-tuong-ung-gioi/14-i-pham-sai-biet'
import c14IiPhamThuHai from './14-tuong-ung-gioi/14-ii-pham-thu-hai'
import c14IiiPhamNghiepDaoThuBa from './14-tuong-ung-gioi/14-iii-pham-nghiep-dao-thu-ba'
import c14IvPhamThuTu from './14-tuong-ung-gioi/14-iv-pham-thu-tu'
import c15IPhamThuNhat from './15-tuong-ung-vo-thi/15-i-pham-thu-nhat'
import c15IiPhamThuHai from './15-tuong-ung-vo-thi/15-ii-pham-thu-hai'
import c16TuongUngKassapa from './16-tuong-ung-kassapa/16-tuong-ung-kassapa'
import c17IPhamThuNhat from './17-tuong-ung-loi-dac-cung-kinh/17-i-pham-thu-nhat'
import c17IiPhamThuHai from './17-tuong-ung-loi-dac-cung-kinh/17-ii-pham-thu-hai'
import c17IiiPhamThuBa from './17-tuong-ung-loi-dac-cung-kinh/17-iii-pham-thu-ba'
import c17IvPhamThuTu from './17-tuong-ung-loi-dac-cung-kinh/17-iv-pham-thu-tu'
import c18IPhamThuNhat from './18-tuong-ung-rahula/18-i-pham-thu-nhat'
import c18IiPhamThuHai from './18-tuong-ung-rahula/18-ii-pham-thu-hai'
import c19IPhamThuNhat from './19-tuong-ung-lakkhana/19-i-pham-thu-nhat'
import c19IiPhamThuHai from './19-tuong-ung-lakkhana/19-ii-pham-thu-hai'
import c20TuongUngThiDu from './20-tuong-ung-thi-du/20-tuong-ung-thi-du'
import c21TuongUngTyKheo from './21-tuong-ung-ty-kheo/21-tuong-ung-ty-kheo'

export default createReadingBook(
  {
    slug: 'kinh-tuong-ung-bo-tap-2',
    title: 'Kinh Tương Ưng Bộ – Tập 2',
    excerpt: 'Thiên Nhân Duyên: 10 tương ưng của Tương Ưng Bộ Kinh (Saṃyutta Nikāya), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tương Ưng Bộ – Tập 2 (Saṃyutta Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 2 là Thiên Nhân Duyên, gồm 10 tương ưng, từ Tương Ưng Nhân Duyên đến Tương Ưng Tỷ Kheo (tương ưng 12–21).',
    thumbnail: '/images/courses/kinh-tuong-ung-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tuong-ung-bo', 'samyutta-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: '12-tuong-ung-nhan-duyen',
      title: '12. Tương Ưng Nhân Duyên',
      chapters: [c12IPhamPhatDa, c12IiPhamDoAn, c12IiiPhamMuoiLuc, c12IvPhamKalaraViSatDeLi, c12VPhamGiaChuThuNam, c12ViPhamCay, c12ViiDaiPhamThuBay, c12ViiiSaMonBaLaMonPhamThuTam, c12IxTrungLuocPham],
    },
    {
      slug: '13-tuong-ung-minh-kien',
      title: '13. Tương Ưng Minh Kiến',
      chapters: [c13TuongUngMinhKien],
    },
    {
      slug: '14-tuong-ung-gioi',
      title: '14. Tương Ưng Giới',
      chapters: [c14IPhamSaiBiet, c14IiPhamThuHai, c14IiiPhamNghiepDaoThuBa, c14IvPhamThuTu],
    },
    {
      slug: '15-tuong-ung-vo-thi',
      title: '15. Tương Ưng Vô Thỉ',
      chapters: [c15IPhamThuNhat, c15IiPhamThuHai],
    },
    {
      slug: '16-tuong-ung-kassapa',
      title: '16. Tương Ưng Kassapa',
      chapters: [c16TuongUngKassapa],
    },
    {
      slug: '17-tuong-ung-loi-dac-cung-kinh',
      title: '17. Tương Ưng Lợi Đắc Cung Kính',
      chapters: [c17IPhamThuNhat, c17IiPhamThuHai, c17IiiPhamThuBa, c17IvPhamThuTu],
    },
    {
      slug: '18-tuong-ung-rahula',
      title: '18. Tương Ưng Ràhula',
      chapters: [c18IPhamThuNhat, c18IiPhamThuHai],
    },
    {
      slug: '19-tuong-ung-lakkhana',
      title: '19. Tương Ưng Lakkhana',
      chapters: [c19IPhamThuNhat, c19IiPhamThuHai],
    },
    {
      slug: '20-tuong-ung-thi-du',
      title: '20. Tương Ưng Thí Dụ',
      chapters: [c20TuongUngThiDu],
    },
    {
      slug: '21-tuong-ung-ty-kheo',
      title: '21. Tương Ưng Tỷ Kheo',
      chapters: [c21TuongUngTyKheo],
    },
  ],
)
