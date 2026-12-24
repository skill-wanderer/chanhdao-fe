import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import phuLauNaHoiDoDauCoNuiSongDatLien from './chuong-1/phu-lau-na-hoi-do-dau-co-nui-song-dat-lien'
import tanhGiacTatLaMinh from './chuong-1/tanh-giac-tat-la-minh'
import nghiepQuaTuongTuc from './chuong-1/nghiep-qua-tuong-tuc'
import caiMeKhongCoCoiGoc from './chuong-1/cai-me-khong-co-coi-goc'
import viSaoCacDaiDungThong from './chuong-2/vi-sao-cac-dai-dung-thong'
import nhuLaiTangChangPhaiTatCaTucLaTatCa from './chuong-2/nhu-lai-tang-chang-phai-tat-ca-tuc-la-tat-ca'
import dienNhaDatDaQuenDau from './chuong-2/dien-nha-dat-da-quen-dau'
import changPhaiNhanDuyenChangPhaiTuNhien from './chuong-3/chang-phai-nhan-duyen-chang-phai-tu-nhien'
import longSachCacLopVanDuc from './chuong-4/long-sach-cac-lop-van-duc'
import moGutCacCanCoiGocPhienNao from './chuong-4/mo-gut-cac-can-coi-goc-phien-nao'
import sauCanLaMotHayLaSau from './chuong-4/sau-can-la-mot-hay-la-sau'
import danhChuongDeChiTanhNghe from './chuong-5/danh-chuong-de-chi-tanh-nghe'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-4',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 4',
    excerpt: 'Phú-lâu-na hỏi do đâu có thế giới và chúng sinh, sự dung thông của các đại, Diễn-nhã-đạt-đa quên đầu, hai nghĩa quyết định và việc mở gút các căn.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 4 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-4.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [khaiKinh],
    },
    {
      slug: 'chuong-1',
      title: 'Chương 1: Nguyên do sinh khởi tương tục',
      chapters: [phuLauNaHoiDoDauCoNuiSongDatLien, tanhGiacTatLaMinh, nghiepQuaTuongTuc, caiMeKhongCoCoiGoc],
    },
    {
      slug: 'chuong-2',
      title: 'Chương 2: Sự dung thông của các đại chủng',
      chapters: [viSaoCacDaiDungThong, nhuLaiTangChangPhaiTatCaTucLaTatCa, dienNhaDatDaQuenDau],
    },
    {
      slug: 'chuong-3',
      title: 'Chương 3: A-nan chấp vào nhân duyên',
      chapters: [changPhaiNhanDuyenChangPhaiTuNhien],
    },
    {
      slug: 'chuong-4',
      title: 'Chương 4: Hai nghĩa quyết định',
      chapters: [longSachCacLopVanDuc, moGutCacCanCoiGocPhienNao, sauCanLaMotHayLaSau],
    },
    {
      slug: 'chuong-5',
      title: 'Chương 5: Nghe không phải là tiếng',
      chapters: [danhChuongDeChiTanhNghe],
    },
  ],
)
