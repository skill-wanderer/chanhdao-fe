import type { Module } from '~/types/course'

import bai44AmMaHanhAmVaThucAmChanhKinh from './bai-44-am-ma-hanh-am-va-thuc-am-chanh-kinh'
import bai45AmMaHanhAmVaThucAmGiangNghia from './bai-45-am-ma-hanh-am-va-thuc-am-giang-nghia'
import bai46ThuLopTieuDietCacAm from './bai-46-thu-lop-tieu-diet-cac-am'
import bai47PhanLuuThong from './bai-47-phan-luu-thong'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-10',
  slug: 'quyen-10',
  title: 'Quyển Mười',
  order: 11,
  lessons: [
    bai44AmMaHanhAmVaThucAmChanhKinh,
    bai45AmMaHanhAmVaThucAmGiangNghia,
    bai46ThuLopTieuDietCacAm,
    bai47PhanLuuThong,
  ],
}

export default moduleData
