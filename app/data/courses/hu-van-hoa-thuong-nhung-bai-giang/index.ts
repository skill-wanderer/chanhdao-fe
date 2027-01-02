import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import loiTuaTuongNhoDenThienSuHuVan from './mo-dau/loi-tua-tuong-nho-den-thien-su-hu-van'
import chuong1MoDau from './nhung-bai-giang-cua-ngai-hu-van/chuong-1-mo-dau'
import chuong2ThienTap from './nhung-bai-giang-cua-ngai-hu-van/chuong-2-thien-tap'
import chuong3ChungNgo from './nhung-bai-giang-cua-ngai-hu-van/chuong-3-chung-ngo'
import chuong4BaiThuyetGiangVeHoaCuaDucPhat from './nhung-bai-giang-cua-ngai-hu-van/chuong-4-bai-thuyet-giang-ve-hoa-cua-duc-phat'
import chuong5CacGiaiDoanPhatTrien from './nhung-bai-giang-cua-ngai-hu-van/chuong-5-cac-giai-doan-phat-trien'
import chuong6ChuongNgai from './nhung-bai-giang-cua-ngai-hu-van/chuong-6-chuong-ngai'
import chuong7CachThoVaTuThe from './nhung-bai-giang-cua-ngai-hu-van/chuong-7-cach-tho-va-tu-the'
import chuong8SuBenChiVaTaiUngBien from './nhung-bai-giang-cua-ngai-hu-van/chuong-8-su-ben-chi-va-tai-ung-bien'
import chuong9SuTruyenThongKhongLoi from './nhung-bai-giang-cua-ngai-hu-van/chuong-9-su-truyen-thong-khong-loi'
import chuong10CuSiBang from './nhung-bai-giang-cua-ngai-hu-van/chuong-10-cu-si-bang'
import chuong11DaoTruongSinhBatTu from './nhung-bai-giang-cua-ngai-hu-van/chuong-11-dao-truong-sinh-bat-tu'
import chuong12MacSon from './nhung-bai-giang-cua-ngai-hu-van/chuong-12-mac-son'
import chuong13KetLuan from './nhung-bai-giang-cua-ngai-hu-van/chuong-13-ket-luan'

export default createReadingBook(
  {
    slug: 'hu-van-hoa-thuong-nhung-bai-giang',
    title: 'Hư Vân Hòa Thượng: Những Bài Giảng',
    excerpt: 'Mười ba bài giảng về thiền và Phật pháp của Hòa thượng Hư Vân.',
    description: 'Những bài giảng của Hòa thượng Hư Vân về thiền tập, chứng ngộ, chướng ngại, cách thở và tư thế, kèm lời tưởng nhớ của người học trò; Nguyễn Xuân Đấu và Trần Dzũng Minh Dân dịch từ bản tiếng Anh.',
    thumbnail: '/images/courses/hu-van-hoa-thuong-nhung-bai-giang.jpg',
    instructor: 'Hòa thượng Hư Vân',
    tags: ['khai-thi', 'thien', 'hu-van'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiNoiDau, loiTuaTuongNhoDenThienSuHuVan],
    },
    {
      slug: 'nhung-bai-giang-cua-ngai-hu-van',
      title: 'Những Bài Giảng Của Ngài Hư Vân',
      chapters: [chuong1MoDau, chuong2ThienTap, chuong3ChungNgo, chuong4BaiThuyetGiangVeHoaCuaDucPhat, chuong5CacGiaiDoanPhatTrien, chuong6ChuongNgai, chuong7CachThoVaTuThe, chuong8SuBenChiVaTaiUngBien, chuong9SuTruyenThongKhongLoi, chuong10CuSiBang, chuong11DaoTruongSinhBatTu, chuong12MacSon, chuong13KetLuan],
    },
  ],
)
