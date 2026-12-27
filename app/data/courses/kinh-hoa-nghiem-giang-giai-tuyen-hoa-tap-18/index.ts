import { createReadingBook } from '../reading-book'
import pham33PhapKhongNghiBanCuaPhatPhan1 from './quyen-46/pham-33-phap-khong-nghi-ban-cua-phat-phan-1'
import pham33PhapKhongNghiBanCuaPhatPhan2 from './quyen-46/pham-33-phap-khong-nghi-ban-cua-phat-phan-2'
import pham33PhapKhongNghiBanCuaPhatPhan3 from './quyen-46/pham-33-phap-khong-nghi-ban-cua-phat-phan-3'
import pham33PhapKhongNghiBanCuaPhatPhan4 from './quyen-46/pham-33-phap-khong-nghi-ban-cua-phat-phan-4'
import pham33PhapKhongNghiBanCuaPhatPhan5 from './quyen-46/pham-33-phap-khong-nghi-ban-cua-phat-phan-5'
import pham33PhapKhongNghiBanCuaPhatPhan6 from './quyen-47/pham-33-phap-khong-nghi-ban-cua-phat-phan-6'
import pham33PhapKhongNghiBanCuaPhatPhan7 from './quyen-47/pham-33-phap-khong-nghi-ban-cua-phat-phan-7'
import pham33PhapKhongNghiBanCuaPhatPhan8 from './quyen-47/pham-33-phap-khong-nghi-ban-cua-phat-phan-8'
import pham33PhapKhongNghiBanCuaPhatPhan9 from './quyen-47/pham-33-phap-khong-nghi-ban-cua-phat-phan-9'
import pham33PhapKhongNghiBanCuaPhatPhan10 from './quyen-47/pham-33-phap-khong-nghi-ban-cua-phat-phan-10'
import pham34MuoiThanBienTuongCuaNhuLaiPhan1 from './quyen-48/pham-34-muoi-than-bien-tuong-cua-nhu-lai-phan-1'
import pham34MuoiThanBienTuongCuaNhuLaiPhan2 from './quyen-48/pham-34-muoi-than-bien-tuong-cua-nhu-lai-phan-2'
import pham34MuoiThanBienTuongCuaNhuLaiPhan3 from './quyen-48/pham-34-muoi-than-bien-tuong-cua-nhu-lai-phan-3'
import pham35CongDucVeDepQuangMinhCuaNhuLaiPhan1 from './quyen-48/pham-35-cong-duc-ve-dep-quang-minh-cua-nhu-lai-phan-1'
import pham35CongDucVeDepQuangMinhCuaNhuLaiPhan2 from './quyen-48/pham-35-cong-duc-ve-dep-quang-minh-cua-nhu-lai-phan-2'
import pham36HanhPhoHienPhan1 from './quyen-49/pham-36-hanh-pho-hien-phan-1'
import pham36HanhPhoHienPhan2 from './quyen-49/pham-36-hanh-pho-hien-phan-2'
import pham36HanhPhoHienPhan3 from './quyen-49/pham-36-hanh-pho-hien-phan-3'
import pham36HanhPhoHienPhan4 from './quyen-49/pham-36-hanh-pho-hien-phan-4'
import hoiHuongCongDuc from './quyen-49/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-18',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 18',
    excerpt: 'Pháp không nghĩ bàn của Phật, mười thân biển tướng, công đức quang minh của Như Lai và hạnh Phổ Hiền.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 18 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-18.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-46',
      title: 'Quyển 46',
      chapters: [pham33PhapKhongNghiBanCuaPhatPhan1, pham33PhapKhongNghiBanCuaPhatPhan2, pham33PhapKhongNghiBanCuaPhatPhan3, pham33PhapKhongNghiBanCuaPhatPhan4, pham33PhapKhongNghiBanCuaPhatPhan5],
    },
    {
      slug: 'quyen-47',
      title: 'Quyển 47',
      chapters: [pham33PhapKhongNghiBanCuaPhatPhan6, pham33PhapKhongNghiBanCuaPhatPhan7, pham33PhapKhongNghiBanCuaPhatPhan8, pham33PhapKhongNghiBanCuaPhatPhan9, pham33PhapKhongNghiBanCuaPhatPhan10],
    },
    {
      slug: 'quyen-48',
      title: 'Quyển 48',
      chapters: [pham34MuoiThanBienTuongCuaNhuLaiPhan1, pham34MuoiThanBienTuongCuaNhuLaiPhan2, pham34MuoiThanBienTuongCuaNhuLaiPhan3, pham35CongDucVeDepQuangMinhCuaNhuLaiPhan1, pham35CongDucVeDepQuangMinhCuaNhuLaiPhan2],
    },
    {
      slug: 'quyen-49',
      title: 'Quyển 49',
      chapters: [pham36HanhPhoHienPhan1, pham36HanhPhoHienPhan2, pham36HanhPhoHienPhan3, pham36HanhPhoHienPhan4, hoiHuongCongDuc],
    },
  ],
)
