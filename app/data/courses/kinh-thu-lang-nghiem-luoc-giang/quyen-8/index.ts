import type { Module } from '~/types/course'

import bai35ViTriTuChungPhan2 from './bai-35-vi-tri-tu-chung-phan-2'
import bai36AnLapThanhViVaTenKinh from './bai-36-an-lap-thanh-vi-va-ten-kinh'
import bai37NghiepQuaLucDaoVaPhanTrongNgoai from './bai-37-nghiep-qua-luc-dao-va-phan-trong-ngoai'
import bai38MuoiTapNhanVaSauGiaoBao from './bai-38-muoi-tap-nhan-va-sau-giao-bao'
import bai39MuoiThuTienVaCoiTroiDucGioi from './bai-39-muoi-thu-tien-va-coi-troi-duc-gioi'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-8',
  slug: 'quyen-8',
  title: 'Quyển Tám',
  order: 9,
  lessons: [
    bai35ViTriTuChungPhan2,
    bai36AnLapThanhViVaTenKinh,
    bai37NghiepQuaLucDaoVaPhanTrongNgoai,
    bai38MuoiTapNhanVaSauGiaoBao,
    bai39MuoiThuTienVaCoiTroiDucGioi,
  ],
}

export default moduleData
