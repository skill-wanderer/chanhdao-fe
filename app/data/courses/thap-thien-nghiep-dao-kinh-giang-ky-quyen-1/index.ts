import { createReadingBook } from '../reading-book'
import loiTua1 from './loi-tua/loi-tua-1'
import loiTua2 from './loi-tua/loi-tua-2'
import tap1 from './duyen-khoi/tap-1'
import tap2 from './duyen-khoi/tap-2'
import thuongDuUngChinh from './thuong-du/thuong-du-ung-chinh'
import tap3 from './thuong-du/tap-3'
import tap4 from './thuong-du/tap-4'
import tap5 from './thuong-du/tap-5'
import tap6 from './thuong-du/tap-6'
import kinhThapThienNghiepDao from './kinh-van/kinh-thap-thien-nghiep-dao'
import tap7 from './de-kinh/tap-7'
import tap8 from './de-kinh/tap-8'
import tap9 from './giang-giai-kinh-van/tap-9'
import tap10 from './giang-giai-kinh-van/tap-10'
import tap11 from './giang-giai-kinh-van/tap-11'
import tap12 from './giang-giai-kinh-van/tap-12'
import tap13 from './giang-giai-kinh-van/tap-13'
import tap14 from './giang-giai-kinh-van/tap-14'
import tap15 from './giang-giai-kinh-van/tap-15'
import tap16 from './giang-giai-kinh-van/tap-16'
import tap17 from './giang-giai-kinh-van/tap-17'
import tap18 from './giang-giai-kinh-van/tap-18'
import tap19 from './giang-giai-kinh-van/tap-19'
import tap20 from './giang-giai-kinh-van/tap-20'
import tap21 from './giang-giai-kinh-van/tap-21'
import tap22 from './giang-giai-kinh-van/tap-22'
import tap23 from './giang-giai-kinh-van/tap-23'
import tap24 from './giang-giai-kinh-van/tap-24'
import tap25 from './doan-tat-ca-kho/tap-25'
import tap26 from './doan-tat-ca-kho/tap-26'
import tap27 from './doan-tat-ca-kho/tap-27'
import tap28 from './doan-tat-ca-kho/tap-28'
import tap29 from './the-nao-la-thap-thien/tap-29'
import tap30 from './the-nao-la-thap-thien/tap-30'
import tap31 from './lia-sat-sanh/tap-31'
import tap32 from './lia-sat-sanh/tap-32'
import tap33 from './lia-trom-cap/tap-33'
import tap34 from './lia-trom-cap/tap-34'
import tap35 from './lia-trom-cap/tap-35'
import tap36 from './lia-trom-cap/tap-36'
import tap37 from './lia-trom-cap/tap-37'
import tap38 from './lia-ta-hanh/tap-38'
import tap39 from './lia-noi-doi/tap-39'
import tap40 from './lia-noi-doi/tap-40'
import tap41 from './lia-noi-ly-gian/tap-41'
import tap42 from './lia-noi-ly-gian/tap-42'
import tap43 from './lia-noi-ly-gian/tap-43'
import tap44 from './lia-noi-ly-gian/tap-44'
import tap45 from './lia-noi-ly-gian/tap-45'
import tap46 from './lia-noi-ly-gian/tap-46'
import tap47 from './lia-noi-ly-gian/tap-47'
import tap48 from './lia-noi-ly-gian/tap-48'
import tap49 from './lia-noi-ly-gian/tap-49'

export default createReadingBook(
  {
    slug: 'thap-thien-nghiep-dao-kinh-giang-ky-quyen-1',
    title: 'Thập Thiện Nghiệp Đạo Kinh Giảng Ký – Quyển 1',
    excerpt: 'Tập 1–49: lời tựa, duyên khởi, thượng dụ Ung Chính, chánh văn kinh, đề kinh và quả lành của việc lìa sát sanh, trộm cắp, tà hạnh, nói dối, nói ly gián.',
    description: 'Pháp sư Tịnh Không giảng Kinh Thập Thiện Nghiệp Đạo tại Tịnh tông Học hội Singapore, quyển 1 trong bộ 3 quyển, Pháp Âm Tuyên Lưu Việt dịch, Minh Trí chủ biên và hiệu đính.',
    thumbnail: '/images/courses/thap-thien-nghiep-dao-kinh-giang-ky-quyen-1.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['thap-thien', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'loi-tua',
      title: 'Lời tựa',
      chapters: [loiTua1, loiTua2],
    },
    {
      slug: 'duyen-khoi',
      title: 'A. Duyên khởi',
      chapters: [tap1, tap2],
    },
    {
      slug: 'thuong-du',
      title: 'Thượng dụ của hoàng đế Ung Chính',
      chapters: [thuongDuUngChinh, tap3, tap4, tap5, tap6],
    },
    {
      slug: 'kinh-van',
      title: 'Kinh Thập Thiện Nghiệp Đạo',
      chapters: [kinhThapThienNghiepDao],
    },
    {
      slug: 'de-kinh',
      title: 'B. Đề kinh',
      chapters: [tap7, tap8],
    },
    {
      slug: 'giang-giai-kinh-van',
      title: 'C. Giảng giải kinh văn',
      chapters: [tap9, tap10, tap11, tap12, tap13, tap14, tap15, tap16, tap17, tap18, tap19, tap20, tap21, tap22, tap23, tap24],
    },
    {
      slug: 'doan-tat-ca-kho',
      title: 'Một pháp đoạn tất cả khổ trong các đường ác',
      chapters: [tap25, tap26, tap27, tap28],
    },
    {
      slug: 'the-nao-la-thap-thien',
      title: 'Thập thiện nghiệp đạo, thế nào là thập thiện?',
      chapters: [tap29, tap30],
    },
    {
      slug: 'lia-sat-sanh',
      title: 'Lìa sát sanh thì được thành tựu mười pháp lìa phiền não',
      chapters: [tap31, tap32],
    },
    {
      slug: 'lia-trom-cap',
      title: 'Lìa trộm cắp thì được mười loại pháp bảo tín',
      chapters: [tap33, tap34, tap35, tap36, tap37],
    },
    {
      slug: 'lia-ta-hanh',
      title: 'Lìa tà hạnh thì được bốn loại pháp mà người trí khen ngợi',
      chapters: [tap38],
    },
    {
      slug: 'lia-noi-doi',
      title: 'Lìa nói dối thì được tám loại pháp mà trời khen ngợi',
      chapters: [tap39, tap40],
    },
    {
      slug: 'lia-noi-ly-gian',
      title: 'Lìa nói ly gián thì được năm pháp không thể phá hoại',
      chapters: [tap41, tap42, tap43, tap44, tap45, tap46, tap47, tap48, tap49],
    },
  ],
)
