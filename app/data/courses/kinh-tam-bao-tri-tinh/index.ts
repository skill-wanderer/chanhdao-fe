import { createReadingBook } from '../reading-book'
import kinhADiDa from './kinh-a-di-da/kinh-a-di-da'
import thichNghiaKinhADiDa from './kinh-a-di-da/thich-nghia-kinh-a-di-da'
import vaiTichVangSanhCoChungNghiem from './kinh-a-di-da/vai-tich-vang-sanh-co-chung-nghiem'
import c48LoiDaiNguyenCuaDucPhatADiDa from './kinh-a-di-da/48-loi-dai-nguyen-cua-duc-phat-a-di-da'
import hongDanhBuuSam from './hong-danh-buu-sam/hong-danh-buu-sam'
import thichNghiaHongDanhBuuSam from './hong-danh-buu-sam/thich-nghia-hong-danh-buu-sam'
import kinhVuLanBon from './kinh-vu-lan-bon/kinh-vu-lan-bon'
import thichNghiaKinhVuLanBon from './kinh-vu-lan-bon/thich-nghia-kinh-vu-lan-bon'
import phamQuanTheAmBoTatPhoMon from './kinh-pho-mon/pham-quan-the-am-bo-tat-pho-mon'
import thichNghiaPhamPhoMon from './kinh-pho-mon/thich-nghia-pham-pho-mon'
import kinhKimCangBatNhaBaLaMat from './kinh-kim-cang/kinh-kim-cang-bat-nha-ba-la-mat'
import thichNghiaKinhKimCang from './kinh-kim-cang/thich-nghia-kinh-kim-cang'
import thichNghiaVanMuoiPhuong from './van-muoi-phuong/thich-nghia-van-muoi-phuong'
import loiBat from './loi-bat/loi-bat'

export default createReadingBook(
  {
    slug: 'kinh-tam-bao-tri-tinh',
    title: 'Kinh Tam Bảo',
    excerpt: 'Năm kinh thường tụng của người Phật tử: A Di Đà, Hồng Danh Bửu Sám, Vu Lan Bồn, Phổ Môn và Kim Cang, kèm phần thích nghĩa.',
    description: 'Bộ Tam Bảo gồm Kinh A Di Đà, Hồng Danh Bửu Sám, Kinh Vu Lan Bồn, phẩm Phổ Môn và Kinh Kim Cang, Hòa thượng Thích Trí Tịnh Việt dịch, kèm thích nghĩa và lời bạt. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/kinh-tam-bao-tri-tinh.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-a-di-da', 'kinh-kim-cang', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'kinh-a-di-da',
      title: 'Kinh A Di Đà',
      chapters: [kinhADiDa, thichNghiaKinhADiDa, vaiTichVangSanhCoChungNghiem, c48LoiDaiNguyenCuaDucPhatADiDa],
    },
    {
      slug: 'hong-danh-buu-sam',
      title: 'Hồng Danh Bửu Sám',
      chapters: [hongDanhBuuSam, thichNghiaHongDanhBuuSam],
    },
    {
      slug: 'kinh-vu-lan-bon',
      title: 'Kinh Vu Lan Bồn',
      chapters: [kinhVuLanBon, thichNghiaKinhVuLanBon],
    },
    {
      slug: 'kinh-pho-mon',
      title: 'Kinh Phổ Môn',
      chapters: [phamQuanTheAmBoTatPhoMon, thichNghiaPhamPhoMon],
    },
    {
      slug: 'kinh-kim-cang',
      title: 'Kinh Kim Cang',
      chapters: [kinhKimCangBatNhaBaLaMat, thichNghiaKinhKimCang],
    },
    {
      slug: 'van-muoi-phuong',
      title: 'Văn Mười Phương',
      chapters: [thichNghiaVanMuoiPhuong],
    },
    {
      slug: 'loi-bat',
      title: 'Lời bạt',
      chapters: [loiBat],
    },
  ],
)
