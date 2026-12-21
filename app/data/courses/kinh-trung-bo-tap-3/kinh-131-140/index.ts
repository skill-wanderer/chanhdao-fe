import type { Module } from '~/types/course'

import kinh131NhatDaHienGia from './kinh-131-nhat-da-hien-gia'
import kinh132ANanNhatDaHienGia from './kinh-132-a-nan-nhat-da-hien-gia'
import kinh133DaiCaChienDienNhatDaHienGia from './kinh-133-dai-ca-chien-dien-nhat-da-hien-gia'
import kinh134LomasakangiyaNhatDaHienGia from './kinh-134-lomasakangiya-nhat-da-hien-gia'
import kinh135TieuKinhNghiepPhanBiet from './kinh-135-tieu-kinh-nghiep-phan-biet'
import kinh136DaiKinhNghiepPhanBiet from './kinh-136-dai-kinh-nghiep-phan-biet'
import kinh137PhanBietSauXu from './kinh-137-phan-biet-sau-xu'
import kinh138TongThuyetVaBietThuyet from './kinh-138-tong-thuyet-va-biet-thuyet'
import kinh139VoTranhPhanBiet from './kinh-139-vo-tranh-phan-biet'
import kinh140GioiPhanBiet from './kinh-140-gioi-phan-biet'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-3-kinh-131-140',
  slug: 'kinh-131-140',
  title: 'Kinh 131 – 140',
  order: 4,
  lessons: [
    kinh131NhatDaHienGia,
    kinh132ANanNhatDaHienGia,
    kinh133DaiCaChienDienNhatDaHienGia,
    kinh134LomasakangiyaNhatDaHienGia,
    kinh135TieuKinhNghiepPhanBiet,
    kinh136DaiKinhNghiepPhanBiet,
    kinh137PhanBietSauXu,
    kinh138TongThuyetVaBietThuyet,
    kinh139VoTranhPhanBiet,
    kinh140GioiPhanBiet,
  ],
}

export default moduleData
