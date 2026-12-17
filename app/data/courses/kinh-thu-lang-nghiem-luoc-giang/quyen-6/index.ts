import type { Module } from '~/types/course'

import bai27VienThongVeNhiCan from './bai-27-vien-thong-ve-nhi-can'
import bai28ChiDichPhepVienTuPhan1 from './bai-28-chi-dich-phep-vien-tu-phan-1'
import bai29ChiDichPhepVienTuPhan2 from './bai-29-chi-dich-phep-vien-tu-phan-2'
import bai30KhuonPhepTuHanhVaBonGioiTrong from './bai-30-khuon-phep-tu-hanh-va-bon-gioi-trong'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-6',
  slug: 'quyen-6',
  title: 'Quyển Sáu',
  order: 7,
  lessons: [
    bai27VienThongVeNhiCan,
    bai28ChiDichPhepVienTuPhan1,
    bai29ChiDichPhepVienTuPhan2,
    bai30KhuonPhepTuHanhVaBonGioiTrong,
  ],
}

export default moduleData
