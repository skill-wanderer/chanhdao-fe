import type { Module } from '~/types/course'

import bai6NguTrungHuyenNghia from './bai-6-ngu-trung-huyen-nghia'
import bai7YeuGiaiPhanTua from './bai-7-yeu-giai-phan-tua'
import bai8YeuGiaiChanhTongKhaiTin from './bai-8-yeu-giai-chanh-tong-khai-tin'
import bai9YeuGiaiChanhTongNguyenVaHanh from './bai-9-yeu-giai-chanh-tong-nguyen-va-hanh'
import bai10YeuGiaiLuuThong from './bai-10-yeu-giai-luu-thong'
import bai11LoiCuoiSach from './bai-11-loi-cuoi-sach'

const moduleData: Module = {
  id: 'module-kinh-a-di-da-yeu-giai-yeu-giai',
  slug: 'yeu-giai',
  title: 'Ngẫu Ích Đại Sư Yếu Giải',
  order: 3,
  lessons: [
    bai6NguTrungHuyenNghia,
    bai7YeuGiaiPhanTua,
    bai8YeuGiaiChanhTongKhaiTin,
    bai9YeuGiaiChanhTongNguyenVaHanh,
    bai10YeuGiaiLuuThong,
    bai11LoiCuoiSach,
  ],
}

export default moduleData
