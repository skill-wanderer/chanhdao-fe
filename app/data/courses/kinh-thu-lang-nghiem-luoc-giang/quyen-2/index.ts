import type { Module } from '~/types/course'

import bai6ChiRoTinhThayPhan2 from './bai-6-chi-ro-tinh-thay-phan-2'
import bai7TinhThayNgoaiThiVaPhiThi from './bai-7-tinh-thay-ngoai-thi-va-phi-thi'
import bai8PhaThuyetNhanDuyenTuNhien from './bai-8-pha-thuyet-nhan-duyen-tu-nhien'
import bai9ChiRaNhanThucSaiLam from './bai-9-chi-ra-nhan-thuc-sai-lam'
import bai10TomThuBonKhoaVaNamAm from './bai-10-tom-thu-bon-khoa-va-nam-am'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-2',
  slug: 'quyen-2',
  title: 'Quyển Nhì',
  order: 3,
  lessons: [
    bai6ChiRoTinhThayPhan2,
    bai7TinhThayNgoaiThiVaPhiThi,
    bai8PhaThuyetNhanDuyenTuNhien,
    bai9ChiRaNhanThucSaiLam,
    bai10TomThuBonKhoaVaNamAm,
  ],
}

export default moduleData
