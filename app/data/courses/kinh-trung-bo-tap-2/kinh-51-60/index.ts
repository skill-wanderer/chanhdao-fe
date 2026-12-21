import type { Module } from '~/types/course'

import kinh51Kandaraka from './kinh-51-kandaraka'
import kinh52BatThanh from './kinh-52-bat-thanh'
import kinh53HuuHoc from './kinh-53-huu-hoc'
import kinh54Potaliya from './kinh-54-potaliya'
import kinh55Jivaka from './kinh-55-jivaka'
import kinh56UuBaLy from './kinh-56-uu-ba-ly'
import kinh57HanhConCho from './kinh-57-hanh-con-cho'
import kinh58VuongTuVoUy from './kinh-58-vuong-tu-vo-uy'
import kinh59NhieuCamTho from './kinh-59-nhieu-cam-tho'
import kinh60KhongGiChuyenHuong from './kinh-60-khong-gi-chuyen-huong'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-2-kinh-51-60',
  slug: 'kinh-51-60',
  title: 'Kinh 51 – 60',
  order: 1,
  lessons: [
    kinh51Kandaraka,
    kinh52BatThanh,
    kinh53HuuHoc,
    kinh54Potaliya,
    kinh55Jivaka,
    kinh56UuBaLy,
    kinh57HanhConCho,
    kinh58VuongTuVoUy,
    kinh59NhieuCamTho,
    kinh60KhongGiChuyenHuong,
  ],
}

export default moduleData
