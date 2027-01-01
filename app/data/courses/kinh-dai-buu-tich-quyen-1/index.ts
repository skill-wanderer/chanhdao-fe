import { createReadingBook } from '../reading-book'
import loiNoiDauCuaDichGia from './loi-dan/loi-noi-dau-cua-dich-gia'
import phuChu from './loi-dan/phu-chu'
import phapHoiTamTuLuatNghiThuNhutPhan1 from './phap-hoi-tam-tu-luat-nghi-thu-nhut/phap-hoi-tam-tu-luat-nghi-thu-nhut-phan-1'
import phapHoiTamTuLuatNghiThuNhutPhan2 from './phap-hoi-tam-tu-luat-nghi-thu-nhut/phap-hoi-tam-tu-luat-nghi-thu-nhut-phan-2'
import phamVoThuongDaLaNiThuNhut from './phap-hoi-vo-bien-trang-nghiem-thu-hai/pham-vo-thuong-da-la-ni-thu-nhut'
import phamXuatLyDaLaNiThuHai from './phap-hoi-vo-bien-trang-nghiem-thu-hai/pham-xuat-ly-da-la-ni-thu-hai'
import phamThanhTinhDaLaNiThuBa from './phap-hoi-vo-bien-trang-nghiem-thu-hai/pham-thanh-tinh-da-la-ni-thu-ba'
import phapHoiMatTichKimCangLucSiThuBaPhan1 from './phap-hoi-mat-tich-kim-cang-luc-si-thu-ba/phap-hoi-mat-tich-kim-cang-luc-si-thu-ba-phan-1'
import phapHoiMatTichKimCangLucSiThuBaPhan2 from './phap-hoi-mat-tich-kim-cang-luc-si-thu-ba/phap-hoi-mat-tich-kim-cang-luc-si-thu-ba-phan-2'
import phapHoiMatTichKimCangLucSiThuBaPhan3 from './phap-hoi-mat-tich-kim-cang-luc-si-thu-ba/phap-hoi-mat-tich-kim-cang-luc-si-thu-ba-phan-3'
import phapHoiMatTichKimCangLucSiThuBaPhan4 from './phap-hoi-mat-tich-kim-cang-luc-si-thu-ba/phap-hoi-mat-tich-kim-cang-luc-si-thu-ba-phan-4'
import phapHoiMatTichKimCangLucSiThuBaPhan5 from './phap-hoi-mat-tich-kim-cang-luc-si-thu-ba/phap-hoi-mat-tich-kim-cang-luc-si-thu-ba-phan-5'
import phapHoiTinhCuThienTuThuTuPhan1 from './phap-hoi-tinh-cu-thien-tu-thu-tu/phap-hoi-tinh-cu-thien-tu-thu-tu-phan-1'
import phapHoiTinhCuThienTuThuTuPhan2 from './phap-hoi-tinh-cu-thien-tu-thu-tu/phap-hoi-tinh-cu-thien-tu-thu-tu-phan-2'
import phapHoiVoLuongThoNhuLaiThuNamPhan1 from './phap-hoi-vo-luong-tho-nhu-lai-thu-nam/phap-hoi-vo-luong-tho-nhu-lai-thu-nam-phan-1'
import phapHoiVoLuongThoNhuLaiThuNamPhan2 from './phap-hoi-vo-luong-tho-nhu-lai-thu-nam/phap-hoi-vo-luong-tho-nhu-lai-thu-nam-phan-2'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-1',
    title: 'Kinh Đại Bửu Tích – Quyển 1',
    excerpt: 'Pháp hội thứ 1 đến thứ 5: Tam Tụ Luật Nghi, Vô Biên Trang Nghiêm, Mật Tích Kim Cang Lực Sĩ, Tịnh Cư Thiên Tử và Vô Lượng Thọ Như Lai, kèm lời nói đầu của dịch giả.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 1 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'loi-dan',
      title: 'Lời dẫn',
      chapters: [loiNoiDauCuaDichGia, phuChu],
    },
    {
      slug: 'phap-hoi-tam-tu-luat-nghi-thu-nhut',
      title: 'Pháp Hội Tam Tụ Luật Nghi Thứ Nhứt',
      chapters: [phapHoiTamTuLuatNghiThuNhutPhan1, phapHoiTamTuLuatNghiThuNhutPhan2],
    },
    {
      slug: 'phap-hoi-vo-bien-trang-nghiem-thu-hai',
      title: 'Pháp Hội Vô Biên Trang Nghiêm Thứ Hai',
      chapters: [phamVoThuongDaLaNiThuNhut, phamXuatLyDaLaNiThuHai, phamThanhTinhDaLaNiThuBa],
    },
    {
      slug: 'phap-hoi-mat-tich-kim-cang-luc-si-thu-ba',
      title: 'Pháp Hội Mật Tích Kim Cang Lực Sĩ Thứ Ba',
      chapters: [phapHoiMatTichKimCangLucSiThuBaPhan1, phapHoiMatTichKimCangLucSiThuBaPhan2, phapHoiMatTichKimCangLucSiThuBaPhan3, phapHoiMatTichKimCangLucSiThuBaPhan4, phapHoiMatTichKimCangLucSiThuBaPhan5],
    },
    {
      slug: 'phap-hoi-tinh-cu-thien-tu-thu-tu',
      title: 'Pháp Hội Tịnh Cư Thiên Tử Thứ Tư',
      chapters: [phapHoiTinhCuThienTuThuTuPhan1, phapHoiTinhCuThienTuThuTuPhan2],
    },
    {
      slug: 'phap-hoi-vo-luong-tho-nhu-lai-thu-nam',
      title: 'Pháp Hội Vô Lượng Thọ Như Lai Thứ Năm',
      chapters: [phapHoiVoLuongThoNhuLaiThuNamPhan1, phapHoiVoLuongThoNhuLaiThuNamPhan2],
    },
  ],
)
