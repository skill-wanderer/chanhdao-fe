import type { Module } from '~/types/course'

import bai22NeuRaCaiCanDeChiChoMe from './bai-22-neu-ra-cai-can-de-chi-cho-me'
import bai23CotKhanDeChiDauNut from './bai-23-cot-khan-de-chi-dau-nut'
import bai24ChiCoiNutTruocSau from './bai-24-chi-coi-nut-truoc-sau'
import bai25VienThongSauTranVaSauCan from './bai-25-vien-thong-sau-tran-va-sau-can'
import bai26VienThongSauThucVaBayDai from './bai-26-vien-thong-sau-thuc-va-bay-dai'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-5',
  slug: 'quyen-5',
  title: 'Quyển Năm',
  order: 6,
  lessons: [
    bai22NeuRaCaiCanDeChiChoMe,
    bai23CotKhanDeChiDauNut,
    bai24ChiCoiNutTruocSau,
    bai25VienThongSauTranVaSauCan,
    bai26VienThongSauThucVaBayDai,
  ],
}

export default moduleData
