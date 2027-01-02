import { createReadingBook } from '../reading-book'
import chuong1ChungSanhTrongBaCoi from './thien-thu-hai/chuong-1-chung-sanh-trong-ba-coi'
import chuong2ThanTrungHuuVaSuThoSanh from './thien-thu-hai/chuong-2-than-trung-huu-va-su-tho-sanh'
import chuong3TheGioiQuanCuaDaoPhat from './thien-thu-hai/chuong-3-the-gioi-quan-cua-dao-phat'
import chuong4CoiDaiThienVaThoiKiep from './thien-thu-hai/chuong-4-coi-dai-thien-va-thoi-kiep'
import chuong5TuDucThichCaDenPhatDiLac from './thien-thu-hai/chuong-5-tu-duc-thich-ca-den-phat-di-lac'
import chuong6CacChungLoaiTheGioi from './thien-thu-hai/chuong-6-cac-chung-loai-the-gioi'
import chuong7BienTheGioiHoaTang from './thien-thu-hai/chuong-7-bien-the-gioi-hoa-tang'
import chuong8PhapGioiTongLuan from './thien-thu-hai/chuong-8-phap-gioi-tong-luan'

export default createReadingBook(
  {
    slug: 'phat-hoc-tinh-yeu-quyen-2',
    title: 'Phật Học Tinh Yếu – Thiên Thứ Hai',
    excerpt: 'Thiên thứ hai của bộ Phật Học Tinh Yếu do Hòa thượng Thích Thiền Tâm biên soạn.',
    description: 'Chúng sanh trong ba cõi, thân trung hữu và sự thọ sanh, thế giới quan của đạo Phật, kiếp và cõi, các loại thế giới, biển thế giới Hoa Tạng và pháp giới.',
    thumbnail: '/images/courses/phat-hoc-tinh-yeu.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['phat-hoc', 'can-ban', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'thien-thu-hai',
      title: 'Thiên Thứ Hai',
      chapters: [chuong1ChungSanhTrongBaCoi, chuong2ThanTrungHuuVaSuThoSanh, chuong3TheGioiQuanCuaDaoPhat, chuong4CoiDaiThienVaThoiKiep, chuong5TuDucThichCaDenPhatDiLac, chuong6CacChungLoaiTheGioi, chuong7BienTheGioiHoaTang, chuong8PhapGioiTongLuan],
    },
  ],
)
