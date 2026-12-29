import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import phatThuyetKinhDiGiao from './mo-dau/phat-thuyet-kinh-di-giao'
import duyenKhoi from './phan-tua/duyen-khoi'
import canBanVeGioiThanhTinh from './chinh-tong/can-ban-ve-gioi-thanh-tinh'
import phuongTienXaLiaCacGioiThanhTinh from './chinh-tong/phuong-tien-xa-lia-cac-gioi-thanh-tinh'
import gioiSinhRaCongDucVaLoiIchKhuyenTu from './chinh-tong/gioi-sinh-ra-cong-duc-va-loi-ich-khuyen-tu'
import doiTriKhoDoCanPhongDat from './chinh-tong/doi-tri-kho-do-can-phong-dat'
import doiTriKhoDoDucPhongDat from './chinh-tong/doi-tri-kho-do-duc-phong-dat'
import doiTriKhoDoThamLam from './chinh-tong/doi-tri-kho-do-tham-lam'
import doiTriKhoDoLuoiBiengVaNguNghi from './chinh-tong/doi-tri-kho-do-luoi-bieng-va-ngu-nghi'
import doiTriPhienNaoDoSanHan from './chinh-tong/doi-tri-phien-nao-do-san-han'
import doiTriPhienNaoDoNgaoManVaSiemKhuc from './chinh-tong/doi-tri-phien-nao-do-ngao-man-va-siem-khuc'
import congDucKhongCau from './tam-cong-duc/cong-duc-khong-cau'
import congDucBietDu from './tam-cong-duc/cong-duc-biet-du'
import congDucXaLia from './tam-cong-duc/cong-duc-xa-lia'
import congDucKhongMetMoi from './tam-cong-duc/cong-duc-khong-met-moi'
import congDucKhongMatChinhNiem from './tam-cong-duc/cong-duc-khong-mat-chinh-niem'
import congDucThienDinh from './tam-cong-duc/cong-duc-thien-dinh'
import congDucTriTue from './tam-cong-duc/cong-duc-tri-tue'
import congDucCuuCanh from './tam-cong-duc/cong-duc-cuu-canh'
import khuyenTuVaLuuThong from './phan-luu-thong/khuyen-tu-va-luu-thong'
import chungQuyetVaLuuThong from './phan-luu-thong/chung-quyet-va-luu-thong'
import dutTruNghiHoac from './phan-luu-thong/dut-tru-nghi-hoac'
import voThuongCuaPhapHuuViVaLoiDanDoCuoiCung from './phan-luu-thong/vo-thuong-cua-phap-huu-vi-va-loi-dan-do-cuoi-cung'

export default createReadingBook(
  {
    slug: 'kinh-di-giao-giang-giai-tuyen-hoa',
    title: 'Kinh Di Giáo Giảng Giải',
    excerpt: 'Hòa thượng Tuyên Hóa giảng Kinh Di Giáo, lời dặn dò cuối cùng của Đức Phật trước khi nhập Niết-bàn.',
    description: 'Toàn văn Kinh Di Giáo và lời giảng của Hòa thượng Tuyên Hóa tại Kim Luân Thánh Tự năm 1979: phần Tựa, phần Chính Tông với giới, định, tuệ và tám công đức, và phần Lưu Thông.',
    thumbnail: '/images/courses/kinh-di-giao-giang-giai-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-di-giao', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiNoiDau, phatThuyetKinhDiGiao],
    },
    {
      slug: 'phan-tua',
      title: 'Phần Tựa',
      chapters: [duyenKhoi],
    },
    {
      slug: 'chinh-tong',
      title: 'Phần Chính Tông: giới và đối trị phiền não',
      chapters: [canBanVeGioiThanhTinh, phuongTienXaLiaCacGioiThanhTinh, gioiSinhRaCongDucVaLoiIchKhuyenTu, doiTriKhoDoCanPhongDat, doiTriKhoDoDucPhongDat, doiTriKhoDoThamLam, doiTriKhoDoLuoiBiengVaNguNghi, doiTriPhienNaoDoSanHan, doiTriPhienNaoDoNgaoManVaSiemKhuc],
    },
    {
      slug: 'tam-cong-duc',
      title: 'Phần Chính Tông: tám công đức',
      chapters: [congDucKhongCau, congDucBietDu, congDucXaLia, congDucKhongMetMoi, congDucKhongMatChinhNiem, congDucThienDinh, congDucTriTue, congDucCuuCanh],
    },
    {
      slug: 'phan-luu-thong',
      title: 'Phần Lưu Thông',
      chapters: [khuyenTuVaLuuThong, chungQuyetVaLuuThong, dutTruNghiHoac, voThuongCuaPhapHuuViVaLoiDanDoCuoiCung],
    },
  ],
)
