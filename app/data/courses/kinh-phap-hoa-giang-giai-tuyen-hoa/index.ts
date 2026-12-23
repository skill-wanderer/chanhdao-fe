import { createReadingBook } from '../reading-book'
import giaiThichTenKinhPhan1 from './mo-dau/giai-thich-ten-kinh-phan-1'
import giaiThichTenKinhPhan2 from './mo-dau/giai-thich-ten-kinh-phan-2'
import giaiThichTenKinhPhan3 from './mo-dau/giai-thich-ten-kinh-phan-3'
import pham01TuaPhan1 from './quyen-1/pham-01-tua-phan-1'
import pham01TuaPhan2 from './quyen-1/pham-01-tua-phan-2'
import pham01TuaPhan3 from './quyen-1/pham-01-tua-phan-3'
import pham01TuaPhan4 from './quyen-1/pham-01-tua-phan-4'
import pham01TuaPhan5 from './quyen-1/pham-01-tua-phan-5'
import pham01TuaPhan6 from './quyen-1/pham-01-tua-phan-6'
import pham01TuaPhan7 from './quyen-1/pham-01-tua-phan-7'
import pham01TuaPhan8 from './quyen-1/pham-01-tua-phan-8'
import pham01TuaPhan9 from './quyen-1/pham-01-tua-phan-9'
import pham01TuaPhan10 from './quyen-1/pham-01-tua-phan-10'
import pham02PhuongTienPhan1 from './quyen-1/pham-02-phuong-tien-phan-1'
import pham02PhuongTienPhan2 from './quyen-1/pham-02-phuong-tien-phan-2'
import pham02PhuongTienPhan3 from './quyen-1/pham-02-phuong-tien-phan-3'
import pham02PhuongTienPhan4 from './quyen-1/pham-02-phuong-tien-phan-4'
import pham02PhuongTienPhan5 from './quyen-1/pham-02-phuong-tien-phan-5'
import pham02PhuongTienPhan6 from './quyen-1/pham-02-phuong-tien-phan-6'
import pham02PhuongTienPhan7 from './quyen-1/pham-02-phuong-tien-phan-7'
import pham03ThiDuPhan1 from './quyen-2/pham-03-thi-du-phan-1'
import pham03ThiDuPhan2 from './quyen-2/pham-03-thi-du-phan-2'
import pham03ThiDuPhan3 from './quyen-2/pham-03-thi-du-phan-3'
import pham03ThiDuPhan4 from './quyen-2/pham-03-thi-du-phan-4'
import pham03ThiDuPhan5 from './quyen-2/pham-03-thi-du-phan-5'
import pham03ThiDuPhan6 from './quyen-2/pham-03-thi-du-phan-6'
import pham03ThiDuPhan7 from './quyen-2/pham-03-thi-du-phan-7'
import pham03ThiDuPhan8 from './quyen-2/pham-03-thi-du-phan-8'
import pham04TinHieuPhan1 from './quyen-2/pham-04-tin-hieu-phan-1'
import pham04TinHieuPhan2 from './quyen-2/pham-04-tin-hieu-phan-2'
import pham04TinHieuPhan3 from './quyen-2/pham-04-tin-hieu-phan-3'
import pham05DuocThaoDu from './quyen-3/pham-05-duoc-thao-du'
import pham06ThoKy from './quyen-3/pham-06-tho-ky'
import pham07HoaThanhDuPhan1 from './quyen-3/pham-07-hoa-thanh-du-phan-1'
import pham07HoaThanhDuPhan2 from './quyen-3/pham-07-hoa-thanh-du-phan-2'
import pham07HoaThanhDuPhan3 from './quyen-3/pham-07-hoa-thanh-du-phan-3'
import pham07HoaThanhDuPhan4 from './quyen-3/pham-07-hoa-thanh-du-phan-4'
import pham08ThoKyChoNamTramViDeTuPhan1 from './quyen-4/pham-08-tho-ky-cho-nam-tram-vi-de-tu-phan-1'
import pham08ThoKyChoNamTramViDeTuPhan2 from './quyen-4/pham-08-tho-ky-cho-nam-tram-vi-de-tu-phan-2'
import pham09ThoKyChoBacHuuHocVaVoHoc from './quyen-4/pham-09-tho-ky-cho-bac-huu-hoc-va-vo-hoc'
import pham10PhapSu from './quyen-4/pham-10-phap-su'
import pham11ThayBaoThapPhan1 from './quyen-4/pham-11-thay-bao-thap-phan-1'
import pham11ThayBaoThapPhan2 from './quyen-4/pham-11-thay-bao-thap-phan-2'
import pham11ThayBaoThapPhan3 from './quyen-4/pham-11-thay-bao-thap-phan-3'
import pham12DeBaDatDaPhan1 from './quyen-4/pham-12-de-ba-dat-da-phan-1'
import pham12DeBaDatDaPhan2 from './quyen-4/pham-12-de-ba-dat-da-phan-2'
import pham13KhuyenTri from './quyen-4/pham-13-khuyen-tri'
import pham14AnLacHanhPhan1 from './quyen-4/pham-14-an-lac-hanh-phan-1'
import pham14AnLacHanhPhan2 from './quyen-4/pham-14-an-lac-hanh-phan-2'
import pham14AnLacHanhPhan3 from './quyen-4/pham-14-an-lac-hanh-phan-3'
import pham15TuDuoiDatVotLenPhan1 from './quyen-5/pham-15-tu-duoi-dat-vot-len-phan-1'
import pham15TuDuoiDatVotLenPhan2 from './quyen-5/pham-15-tu-duoi-dat-vot-len-phan-2'
import pham16ThoLuongCuaNhuLaiPhan1 from './quyen-5/pham-16-tho-luong-cua-nhu-lai-phan-1'
import pham16ThoLuongCuaNhuLaiPhan2 from './quyen-5/pham-16-tho-luong-cua-nhu-lai-phan-2'
import pham17PhanBietCongDucPhan1 from './quyen-5/pham-17-phan-biet-cong-duc-phan-1'
import pham17PhanBietCongDucPhan2 from './quyen-5/pham-17-phan-biet-cong-duc-phan-2'
import pham18TuyHyCongDuc from './quyen-5/pham-18-tuy-hy-cong-duc'
import pham19CongDucPhapSuPhan1 from './quyen-6/pham-19-cong-duc-phap-su-phan-1'
import pham19CongDucPhapSuPhan2 from './quyen-6/pham-19-cong-duc-phap-su-phan-2'
import pham19CongDucPhapSuPhan3 from './quyen-6/pham-19-cong-duc-phap-su-phan-3'
import pham20BoTatThuongBatKhinh from './quyen-6/pham-20-bo-tat-thuong-bat-khinh'
import pham21ThanLucCuaNhuLai from './quyen-6/pham-21-than-luc-cua-nhu-lai'
import pham22ChucLuy from './quyen-6/pham-22-chuc-luy'
import pham23BonSuCuaBoTatDuocVuongPhan1 from './quyen-6/pham-23-bon-su-cua-bo-tat-duoc-vuong-phan-1'
import pham23BonSuCuaBoTatDuocVuongPhan2 from './quyen-6/pham-23-bon-su-cua-bo-tat-duoc-vuong-phan-2'
import pham24BoTatDieuAm from './quyen-7/pham-24-bo-tat-dieu-am'
import pham25PhoMonBoTatQuanTheAmPhan1 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-1'
import pham25PhoMonBoTatQuanTheAmPhan2 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-2'
import pham25PhoMonBoTatQuanTheAmPhan3 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-3'
import pham25PhoMonBoTatQuanTheAmPhan4 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-4'
import pham25PhoMonBoTatQuanTheAmPhan5 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-5'
import pham25PhoMonBoTatQuanTheAmPhan6 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-6'
import pham25PhoMonBoTatQuanTheAmPhan7 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-7'
import pham25PhoMonBoTatQuanTheAmPhan8 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-8'
import pham25PhoMonBoTatQuanTheAmPhan9 from './quyen-7/pham-25-pho-mon-bo-tat-quan-the-am-phan-9'
import pham26DaLaNi from './quyen-7/pham-26-da-la-ni'
import pham27BonSuCuaBoTatVuaDieuTrangNghiem from './quyen-7/pham-27-bon-su-cua-bo-tat-vua-dieu-trang-nghiem'
import pham28KhuyenPhatCuaBoTatPhoHien from './quyen-7/pham-28-khuyen-phat-cua-bo-tat-pho-hien'

export default createReadingBook(
  {
    slug: 'kinh-phap-hoa-giang-giai-tuyen-hoa',
    title: 'Kinh Diệu Pháp Liên Hoa Giảng Giải',
    excerpt: 'Hòa thượng Tuyên Hóa giảng giải Kinh Pháp Hoa: phần giải thích tên kinh và trọn bảy quyển, 28 phẩm, do Tỳ kheo Thích Minh Định Việt dịch.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Pháp Hoa: phần giải thích tên kinh và trọn bảy quyển, 28 phẩm, do Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-phap-hoa-giang-giai-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-phap-hoa'],
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        giaiThichTenKinhPhan1,
        giaiThichTenKinhPhan2,
        giaiThichTenKinhPhan3,
      ],
    },
    {
      slug: 'quyen-1',
      title: 'Quyển 1',
      chapters: [
        pham01TuaPhan1,
        pham01TuaPhan2,
        pham01TuaPhan3,
        pham01TuaPhan4,
        pham01TuaPhan5,
        pham01TuaPhan6,
        pham01TuaPhan7,
        pham01TuaPhan8,
        pham01TuaPhan9,
        pham01TuaPhan10,
        pham02PhuongTienPhan1,
        pham02PhuongTienPhan2,
        pham02PhuongTienPhan3,
        pham02PhuongTienPhan4,
        pham02PhuongTienPhan5,
        pham02PhuongTienPhan6,
        pham02PhuongTienPhan7,
      ],
    },
    {
      slug: 'quyen-2',
      title: 'Quyển 2',
      chapters: [
        pham03ThiDuPhan1,
        pham03ThiDuPhan2,
        pham03ThiDuPhan3,
        pham03ThiDuPhan4,
        pham03ThiDuPhan5,
        pham03ThiDuPhan6,
        pham03ThiDuPhan7,
        pham03ThiDuPhan8,
        pham04TinHieuPhan1,
        pham04TinHieuPhan2,
        pham04TinHieuPhan3,
      ],
    },
    {
      slug: 'quyen-3',
      title: 'Quyển 3',
      chapters: [
        pham05DuocThaoDu,
        pham06ThoKy,
        pham07HoaThanhDuPhan1,
        pham07HoaThanhDuPhan2,
        pham07HoaThanhDuPhan3,
        pham07HoaThanhDuPhan4,
      ],
    },
    {
      slug: 'quyen-4',
      title: 'Quyển 4',
      chapters: [
        pham08ThoKyChoNamTramViDeTuPhan1,
        pham08ThoKyChoNamTramViDeTuPhan2,
        pham09ThoKyChoBacHuuHocVaVoHoc,
        pham10PhapSu,
        pham11ThayBaoThapPhan1,
        pham11ThayBaoThapPhan2,
        pham11ThayBaoThapPhan3,
        pham12DeBaDatDaPhan1,
        pham12DeBaDatDaPhan2,
        pham13KhuyenTri,
        pham14AnLacHanhPhan1,
        pham14AnLacHanhPhan2,
        pham14AnLacHanhPhan3,
      ],
    },
    {
      slug: 'quyen-5',
      title: 'Quyển 5',
      chapters: [
        pham15TuDuoiDatVotLenPhan1,
        pham15TuDuoiDatVotLenPhan2,
        pham16ThoLuongCuaNhuLaiPhan1,
        pham16ThoLuongCuaNhuLaiPhan2,
        pham17PhanBietCongDucPhan1,
        pham17PhanBietCongDucPhan2,
        pham18TuyHyCongDuc,
      ],
    },
    {
      slug: 'quyen-6',
      title: 'Quyển 6',
      chapters: [
        pham19CongDucPhapSuPhan1,
        pham19CongDucPhapSuPhan2,
        pham19CongDucPhapSuPhan3,
        pham20BoTatThuongBatKhinh,
        pham21ThanLucCuaNhuLai,
        pham22ChucLuy,
        pham23BonSuCuaBoTatDuocVuongPhan1,
        pham23BonSuCuaBoTatDuocVuongPhan2,
      ],
    },
    {
      slug: 'quyen-7',
      title: 'Quyển 7',
      chapters: [
        pham24BoTatDieuAm,
        pham25PhoMonBoTatQuanTheAmPhan1,
        pham25PhoMonBoTatQuanTheAmPhan2,
        pham25PhoMonBoTatQuanTheAmPhan3,
        pham25PhoMonBoTatQuanTheAmPhan4,
        pham25PhoMonBoTatQuanTheAmPhan5,
        pham25PhoMonBoTatQuanTheAmPhan6,
        pham25PhoMonBoTatQuanTheAmPhan7,
        pham25PhoMonBoTatQuanTheAmPhan8,
        pham25PhoMonBoTatQuanTheAmPhan9,
        pham26DaLaNi,
        pham27BonSuCuaBoTatVuaDieuTrangNghiem,
        pham28KhuyenPhatCuaBoTatPhoHien,
      ],
    },
  ],
)
