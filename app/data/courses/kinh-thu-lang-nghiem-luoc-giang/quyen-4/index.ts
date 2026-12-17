import type { Module } from '~/types/course'

import bai16TiepTucGiaDoiVaCacDai from './bai-16-tiep-tuc-gia-doi-va-cac-dai'
import bai17TinhDieuMinhHopNhuLaiTang from './bai-17-tinh-dieu-minh-hop-nhu-lai-tang'
import bai18MeVongKhongNhanHetMeTucBoDe from './bai-18-me-vong-khong-nhan-het-me-tuc-bo-de'
import bai19PhaXichNhanDuyenVaTuNhien from './bai-19-pha-xich-nhan-duyen-va-tu-nhien'
import bai20ChiNghiaQuyetDinh from './bai-20-chi-nghia-quyet-dinh'
import bai21DanhChuongThatNghiemTinhThuong from './bai-21-danh-chuong-that-nghiem-tinh-thuong'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-4',
  slug: 'quyen-4',
  title: 'Quyển Bốn',
  order: 5,
  lessons: [
    bai16TiepTucGiaDoiVaCacDai,
    bai17TinhDieuMinhHopNhuLaiTang,
    bai18MeVongKhongNhanHetMeTucBoDe,
    bai19PhaXichNhanDuyenVaTuNhien,
    bai20ChiNghiaQuyetDinh,
    bai21DanhChuongThatNghiemTinhThuong,
  ],
}

export default moduleData
