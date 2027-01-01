import { createReadingBook } from '../reading-book'
import loiNoiDau from './phan-mo-dau/loi-noi-dau'
import phapMonNiemPhatLaThangPhuongTienCuaNhuLai from './phan-mo-dau/phap-mon-niem-phat-la-thang-phuong-tien-cua-nhu-lai'
import chuongThuNhutTienThanCuaCucLacGiaoChuADiDaPhat from './chuong-mot-den-chuong-bay/chuong-thu-nhut-tien-than-cua-cuc-lac-giao-chu-a-di-da-phat'
import chuongThuHaiDanhHieu from './chuong-mot-den-chuong-bay/chuong-thu-hai-danh-hieu'
import chuongThuBaHoangNguyenVaDaiHanh from './chuong-mot-den-chuong-bay/chuong-thu-ba-hoang-nguyen-va-dai-hanh'
import chuongThuTuThanTuong from './chuong-mot-den-chuong-bay/chuong-thu-tu-than-tuong'
import chuongThuNamQuocDo from './chuong-mot-den-chuong-bay/chuong-thu-nam-quoc-do'
import chuongThuSauChuDaiBoTatKhuyenNguoiNiemPhatVa from './chuong-mot-den-chuong-bay/chuong-thu-sau-chu-dai-bo-tat-khuyen-nguoi-niem-phat-va'
import chuongThuBayLienTongChuToPhan1 from './chuong-mot-den-chuong-bay/chuong-thu-bay-lien-tong-chu-to-phan-1'
import chuongThuBayLienTongChuToPhan2 from './chuong-mot-den-chuong-bay/chuong-thu-bay-lien-tong-chu-to-phan-2'
import chuSuTang from './chuong-thu-tam-tu-chung-vang-sanh-thu-nhut/chu-su-tang'
import chuSuNi from './chuong-thu-tam-tu-chung-vang-sanh-thu-nhut/chu-su-ni'
import chuTinSi from './chuong-thu-tam-tu-chung-vang-sanh-thu-nhut/chu-tin-si'
import chuTinNu from './chuong-thu-tam-tu-chung-vang-sanh-thu-nhut/chu-tin-nu'
import chuSuTang2 from './tu-chung-vang-sanh-thu-nhi/chu-su-tang-2'
import chuSuNi2 from './tu-chung-vang-sanh-thu-nhi/chu-su-ni-2'
import chuTinSi2 from './tu-chung-vang-sanh-thu-nhi/chu-tin-si-2'
import chuTinNu2 from './tu-chung-vang-sanh-thu-nhi/chu-tin-nu-2'
import chuSuTang3 from './tu-chung-vang-sanh-thu-ba/chu-su-tang-3'
import chuSuNi3 from './tu-chung-vang-sanh-thu-ba/chu-su-ni-3'
import chuTinSi3 from './tu-chung-vang-sanh-thu-ba/chu-tin-si-3'
import chuTinNu3 from './tu-chung-vang-sanh-thu-ba/chu-tin-nu-3'
import chuSuTang4 from './tu-chung-vang-sanh-thu-tu/chu-su-tang-4'
import chuSuNi4 from './tu-chung-vang-sanh-thu-tu/chu-su-ni-4'
import chuTinSi4 from './tu-chung-vang-sanh-thu-tu/chu-tin-si-4'
import chuTinNu4 from './tu-chung-vang-sanh-thu-tu/chu-tin-nu-4'

export default createReadingBook(
  {
    slug: 'duong-ve-cuc-lac',
    title: 'Đường Về Cực Lạc',
    excerpt: 'Hạnh nguyện của đức Phật A Di Đà, cõi Cực Lạc, các vị Tổ Liên tông và nhiều gương vãng sanh của tứ chúng.',
    description: 'Bộ sách Tịnh độ Hòa thượng Thích Trí Tịnh biên soạn: tiền thân, danh hiệu và hạnh nguyện của đức Phật A Di Đà, cõi Cực Lạc, chư Tổ và các gương vãng sanh. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/duong-ve-cuc-lac.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['tinh-do', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phan-mo-dau',
      title: 'Phần mở đầu',
      chapters: [loiNoiDau, phapMonNiemPhatLaThangPhuongTienCuaNhuLai],
    },
    {
      slug: 'chuong-mot-den-chuong-bay',
      title: 'Chương một đến chương bảy',
      chapters: [chuongThuNhutTienThanCuaCucLacGiaoChuADiDaPhat, chuongThuHaiDanhHieu, chuongThuBaHoangNguyenVaDaiHanh, chuongThuTuThanTuong, chuongThuNamQuocDo, chuongThuSauChuDaiBoTatKhuyenNguoiNiemPhatVa, chuongThuBayLienTongChuToPhan1, chuongThuBayLienTongChuToPhan2],
    },
    {
      slug: 'chuong-thu-tam-tu-chung-vang-sanh-thu-nhut',
      title: 'Chương thứ tám: Tứ chúng vãng sanh thứ nhứt',
      chapters: [chuSuTang, chuSuNi, chuTinSi, chuTinNu],
    },
    {
      slug: 'tu-chung-vang-sanh-thu-nhi',
      title: 'Tứ chúng vãng sanh thứ nhì',
      chapters: [chuSuTang2, chuSuNi2, chuTinSi2, chuTinNu2],
    },
    {
      slug: 'tu-chung-vang-sanh-thu-ba',
      title: 'Tứ chúng vãng sanh thứ ba',
      chapters: [chuSuTang3, chuSuNi3, chuTinSi3, chuTinNu3],
    },
    {
      slug: 'tu-chung-vang-sanh-thu-tu',
      title: 'Tứ chúng vãng sanh thứ tư',
      chapters: [chuSuTang4, chuSuNi4, chuTinSi4, chuTinNu4],
    },
  ],
)
