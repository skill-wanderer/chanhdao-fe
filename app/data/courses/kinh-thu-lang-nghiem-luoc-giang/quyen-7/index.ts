import type { Module } from '~/types/course'

import bai31MatGiaoVaNghiThucDaoTruong from './bai-31-mat-giao-va-nghi-thuc-dao-truong'
import bai32ThanChuPhatDinhThuLangNghiem from './bai-32-than-chu-phat-dinh-thu-lang-nghiem'
import bai33LoiIchTriTungThanChu from './bai-33-loi-ich-tri-tung-than-chu'
import bai34ViTriTuChungPhan1 from './bai-34-vi-tri-tu-chung-phan-1'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-7',
  slug: 'quyen-7',
  title: 'Quyển Bảy',
  order: 8,
  lessons: [
    bai31MatGiaoVaNghiThucDaoTruong,
    bai32ThanChuPhatDinhThuLangNghiem,
    bai33LoiIchTriTungThanChu,
    bai34ViTriTuChungPhan1,
  ],
}

export default moduleData
