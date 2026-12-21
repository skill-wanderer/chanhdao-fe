import type { Module } from '~/types/course'

import kinh111BatDoan from './kinh-111-bat-doan'
import kinh112SauThanhTinh from './kinh-112-sau-thanh-tinh'
import kinh113ChanNhan from './kinh-113-chan-nhan'
import kinh114NenHanhTriKhongNenHanhTri from './kinh-114-nen-hanh-tri-khong-nen-hanh-tri'
import kinh115DaGioi from './kinh-115-da-gioi'
import kinh116ThonTien from './kinh-116-thon-tien'
import kinh117DaiKinhBonMuoi from './kinh-117-dai-kinh-bon-muoi'
import kinh118NhapTucXuatTucNiem from './kinh-118-nhap-tuc-xuat-tuc-niem'
import kinh119ThanHanhNiem from './kinh-119-than-hanh-niem'
import kinh120HanhSanh from './kinh-120-hanh-sanh'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-3-kinh-111-120',
  slug: 'kinh-111-120',
  title: 'Kinh 111 – 120',
  order: 2,
  lessons: [
    kinh111BatDoan,
    kinh112SauThanhTinh,
    kinh113ChanNhan,
    kinh114NenHanhTriKhongNenHanhTri,
    kinh115DaGioi,
    kinh116ThonTien,
    kinh117DaiKinhBonMuoi,
    kinh118NhapTucXuatTucNiem,
    kinh119ThanHanhNiem,
    kinh120HanhSanh,
  ],
}

export default moduleData
