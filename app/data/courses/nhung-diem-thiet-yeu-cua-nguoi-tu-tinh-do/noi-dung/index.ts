import type { Module } from '~/types/course'

import bai3DuyenKhoiVaSanhTuLaDaiSu from './bai-3-duyen-khoi-va-sanh-tu-la-dai-su'
import bai4HanhVaNamGioi from './bai-4-hanh-va-nam-gioi'
import bai5BonDieuLoiKhiGiuGioiNiemPhat from './bai-5-bon-dieu-loi-khi-giu-gioi-niem-phat'
import bai6BuocDauDinhTamVaMucDichTinhDo from './bai-6-buoc-dau-dinh-tam-va-muc-dich-tinh-do'
import bai7TheGioiUeDoVaTinhDo from './bai-7-the-gioi-ue-do-va-tinh-do'
import bai8LinhHonVaXacThan from './bai-8-linh-hon-va-xac-than'
import bai9TinDinhVaChuBenTinhTan from './bai-9-tin-dinh-va-chu-ben-tinh-tan'
import bai10NhatNiemVaHoNiemKhongGian from './bai-10-nhat-niem-va-ho-niem-khong-gian'
import bai11NguyenThu181920VaChinPham from './bai-11-nguyen-thu-18-19-20-va-chin-pham'
import bai12BonCachAnVaGiaiNghiCucLac from './bai-12-bon-cach-an-va-giai-nghi-cuc-lac'
import bai13SuLyNhanQuaVaNghiep from './bai-13-su-ly-nhan-qua-va-nghiep'
import bai14HoNiemAnChungVaChamSocLucLamChung from './bai-14-ho-niem-an-chung-va-cham-soc-luc-lam-chung'
import bai15PhatNguyenVaChuyenNguoiTuTu from './bai-15-phat-nguyen-va-chuyen-nguoi-tu-tu'

const moduleData: Module = {
  id: 'module-nhung-diem-thiet-yeu-noi-dung',
  slug: 'noi-dung',
  title: 'Nội dung bài giảng',
  order: 2,
  lessons: [
    bai3DuyenKhoiVaSanhTuLaDaiSu,
    bai4HanhVaNamGioi,
    bai5BonDieuLoiKhiGiuGioiNiemPhat,
    bai6BuocDauDinhTamVaMucDichTinhDo,
    bai7TheGioiUeDoVaTinhDo,
    bai8LinhHonVaXacThan,
    bai9TinDinhVaChuBenTinhTan,
    bai10NhatNiemVaHoNiemKhongGian,
    bai11NguyenThu181920VaChinPham,
    bai12BonCachAnVaGiaiNghiCucLac,
    bai13SuLyNhanQuaVaNghiep,
    bai14HoNiemAnChungVaChamSocLucLamChung,
    bai15PhatNguyenVaChuyenNguoiTuTu,
  ],
}

export default moduleData
