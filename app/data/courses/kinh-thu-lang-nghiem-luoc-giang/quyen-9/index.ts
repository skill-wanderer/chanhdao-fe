import type { Module } from '~/types/course'

import bai40SacGioiVoSacGioiVaATuLa from './bai-40-sac-gioi-vo-sac-gioi-va-a-tu-la'
import bai41ChoHuVongCuaBayLoai from './bai-41-cho-hu-vong-cua-bay-loai'
import bai42PhanBietAmMaSacThuTuongChanhKinh from './bai-42-phan-biet-am-ma-sac-thu-tuong-chanh-kinh'
import bai43PhanBietAmMaSacThuTuongGiangNghia from './bai-43-phan-biet-am-ma-sac-thu-tuong-giang-nghia'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-9',
  slug: 'quyen-9',
  title: 'Quyển Chín',
  order: 10,
  lessons: [
    bai40SacGioiVoSacGioiVaATuLa,
    bai41ChoHuVongCuaBayLoai,
    bai42PhanBietAmMaSacThuTuongChanhKinh,
    bai43PhanBietAmMaSacThuTuongGiangNghia,
  ],
}

export default moduleData
