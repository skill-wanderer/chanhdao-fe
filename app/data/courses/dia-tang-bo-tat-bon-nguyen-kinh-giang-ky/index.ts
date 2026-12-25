import { createReadingBook } from '../reading-book'
import doiLoiBayTo from './gioi-thieu/doi-loi-bay-to'
import tap1 from './gioi-thieu/tap-1'
import tap2 from './gioi-thieu/tap-2'
import tap3 from './pham-1/tap-3'
import tap4 from './pham-1/tap-4'
import tap5 from './pham-1/tap-5'
import tap6 from './pham-1/tap-6'
import tap7 from './pham-1/tap-7'
import tap8 from './pham-2/tap-8'
import tap9 from './pham-3/tap-9'
import tap10 from './pham-4/tap-10'
import tap11 from './pham-4/tap-11'
import tap12 from './pham-4/tap-12'
import tap13 from './pham-4/tap-13'
import tap14 from './pham-4/tap-14'
import tap15 from './pham-5/tap-15'
import tap16 from './pham-5/tap-16'
import tap17 from './pham-5/tap-17'
import tap18 from './pham-6/tap-18'
import tap19 from './pham-6/tap-19'
import tap20 from './pham-6/tap-20'
import tap21 from './pham-6/tap-21'
import tap22 from './pham-6/tap-22'
import tap23 from './pham-6/tap-23'
import tap24 from './pham-6/tap-24'
import tap25 from './pham-6/tap-25'
import tap26 from './pham-7/tap-26'
import tap27 from './pham-7/tap-27'
import tap28 from './pham-8/tap-28'
import tap29 from './pham-8/tap-29'
import tap30 from './pham-8/tap-30'
import tap31 from './pham-8/tap-31'
import tap32 from './pham-9/tap-32'
import tap33 from './pham-9/tap-33'
import tap34 from './pham-9/tap-34'
import tap35 from './pham-10/tap-35'
import tap36 from './pham-10/tap-36'
import tap37 from './pham-10/tap-37'
import tap38 from './pham-10/tap-38'
import tap39 from './pham-10/tap-39'
import tap40 from './pham-11/tap-40'
import tap41 from './pham-11/tap-41'
import tap42 from './pham-11/tap-42'
import tap43 from './pham-12/tap-43'
import tap44 from './pham-12/tap-44'
import tap45 from './pham-12/tap-45'
import tap46 from './pham-12/tap-46'
import tap47 from './pham-12/tap-47'
import tap48 from './pham-12/tap-48'
import tap49 from './pham-12/tap-49'
import tap50 from './pham-13/tap-50'
import tap51 from './pham-13/tap-51'

export default createReadingBook(
  {
    slug: 'dia-tang-bo-tat-bon-nguyen-kinh-giang-ky',
    title: 'Địa Tạng Bồ Tát Bổn Nguyện Kinh Giảng Ký',
    excerpt: 'Pháp sư Tịnh Không giảng kinh Địa Tạng Bổn Nguyện tại Tịnh Tông Học Hội Tân Gia Ba năm 1998, trọn bộ 51 tập; Nhóm Diệu Âm chuyển ngữ.',
    description: 'Địa Tạng Bồ Tát Bổn Nguyện Kinh Giảng Ký: 51 tập giảng của pháp sư Tịnh Không tại Tịnh Tông Học Hội Tân Gia Ba từ ngày 28/5/1998, theo mười ba phẩm của kinh, gồm chánh văn chữ Hán, âm Hán Việt, dịch nghĩa và lời giảng. Nhóm Diệu Âm chuyển ngữ.',
    thumbnail: '/images/courses/dia-tang-bo-tat-bon-nguyen-kinh-giang-ky.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-dia-tang', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu đề kinh',
      chapters: [doiLoiBayTo, tap1, tap2],
    },
    {
      slug: 'pham-1',
      title: 'Phẩm 1: Thần thông trên cung trời Đao Lợi',
      chapters: [tap3, tap4, tap5, tap6, tap7],
    },
    {
      slug: 'pham-2',
      title: 'Phẩm 2: Phân thân tập hội',
      chapters: [tap8],
    },
    {
      slug: 'pham-3',
      title: 'Phẩm 3: Quán nghiệp duyên chúng sanh',
      chapters: [tap9],
    },
    {
      slug: 'pham-4',
      title: 'Phẩm 4: Nghiệp cảm của chúng sanh ở cõi Diêm Phù',
      chapters: [tap10, tap11, tap12, tap13, tap14],
    },
    {
      slug: 'pham-5',
      title: 'Phẩm 5: Danh hiệu của địa ngục',
      chapters: [tap15, tap16, tap17],
    },
    {
      slug: 'pham-6',
      title: 'Phẩm 6: Như Lai tán thán',
      chapters: [tap18, tap19, tap20, tap21, tap22, tap23, tap24, tap25],
    },
    {
      slug: 'pham-7',
      title: 'Phẩm 7: Lợi ích cho kẻ còn người mất',
      chapters: [tap26, tap27],
    },
    {
      slug: 'pham-8',
      title: 'Phẩm 8: Các vua Diêm La và quyến thuộc tán thán',
      chapters: [tap28, tap29, tap30, tap31],
    },
    {
      slug: 'pham-9',
      title: 'Phẩm 9: Xưng danh hiệu chư Phật',
      chapters: [tap32, tap33, tap34],
    },
    {
      slug: 'pham-10',
      title: 'Phẩm 10: Nhân duyên và so sánh công đức bố thí',
      chapters: [tap35, tap36, tap37, tap38, tap39],
    },
    {
      slug: 'pham-11',
      title: 'Phẩm 11: Địa thần hộ pháp',
      chapters: [tap40, tap41, tap42],
    },
    {
      slug: 'pham-12',
      title: 'Phẩm 12: Thấy nghe được lợi ích',
      chapters: [tap43, tap44, tap45, tap46, tap47, tap48, tap49],
    },
    {
      slug: 'pham-13',
      title: 'Phẩm 13: Dặn dò cứu độ nhân thiên',
      chapters: [tap50, tap51],
    },
  ],
)
