import type { Module } from '~/types/course'

import kinh141PhanBietVeSuThat from './kinh-141-phan-biet-ve-su-that'
import kinh142PhanBietCungDuong from './kinh-142-phan-biet-cung-duong'
import kinh143GiaoGioiCapCoDoc from './kinh-143-giao-gioi-cap-co-doc'
import kinh144GiaoGioiChanna from './kinh-144-giao-gioi-channa'
import kinh145GiaoGioiPhuLauNa from './kinh-145-giao-gioi-phu-lau-na'
import kinh146GiaoGioiNandaka from './kinh-146-giao-gioi-nandaka'
import kinh147TieuKinhGiaoGioiLaHauLa from './kinh-147-tieu-kinh-giao-gioi-la-hau-la'
import kinh148SauSau from './kinh-148-sau-sau'
import kinh149DaiKinhSauXu from './kinh-149-dai-kinh-sau-xu'
import kinh150NoiChoDanNagaravinda from './kinh-150-noi-cho-dan-nagaravinda'
import kinh151KhatThucThanhTinh from './kinh-151-khat-thuc-thanh-tinh'
import kinh152CanTuTap from './kinh-152-can-tu-tap'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-3-kinh-141-152',
  slug: 'kinh-141-152',
  title: 'Kinh 141 – 152',
  order: 5,
  lessons: [
    kinh141PhanBietVeSuThat,
    kinh142PhanBietCungDuong,
    kinh143GiaoGioiCapCoDoc,
    kinh144GiaoGioiChanna,
    kinh145GiaoGioiPhuLauNa,
    kinh146GiaoGioiNandaka,
    kinh147TieuKinhGiaoGioiLaHauLa,
    kinh148SauSau,
    kinh149DaiKinhSauXu,
    kinh150NoiChoDanNagaravinda,
    kinh151KhatThucThanhTinh,
    kinh152CanTuTap,
  ],
}

export default moduleData
