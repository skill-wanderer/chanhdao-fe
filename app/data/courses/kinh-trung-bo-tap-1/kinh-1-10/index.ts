import type { Module } from '~/types/course'

import kinh1PhapMonCanBan from './kinh-1-phap-mon-can-ban'
import kinh2TatCaCacLauHoac from './kinh-2-tat-ca-cac-lau-hoac'
import kinh3ThuaTuPhap from './kinh-3-thua-tu-phap'
import kinh4SoHaiKhiepDam from './kinh-4-so-hai-khiep-dam'
import kinh5KhongUeNhiem from './kinh-5-khong-ue-nhiem'
import kinh6UocNguyen from './kinh-6-uoc-nguyen'
import kinh7ViDuTamVai from './kinh-7-vi-du-tam-vai'
import kinh8DoanGiam from './kinh-8-doan-giam'
import kinh9ChanhTriKien from './kinh-9-chanh-tri-kien'
import kinh10NiemXu from './kinh-10-niem-xu'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-1-kinh-1-10',
  slug: 'kinh-1-10',
  title: 'Kinh 1 – 10',
  order: 2,
  lessons: [
    kinh1PhapMonCanBan,
    kinh2TatCaCacLauHoac,
    kinh3ThuaTuPhap,
    kinh4SoHaiKhiepDam,
    kinh5KhongUeNhiem,
    kinh6UocNguyen,
    kinh7ViDuTamVai,
    kinh8DoanGiam,
    kinh9ChanhTriKien,
    kinh10NiemXu,
  ],
}

export default moduleData
