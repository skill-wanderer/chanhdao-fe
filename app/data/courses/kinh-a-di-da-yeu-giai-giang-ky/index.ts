import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import danNhap from './mo-dau/dan-nhap'
import giangGiaiLoiTua from './loi-tua-yeu-giai/giang-giai-loi-tua'
import thichDanh from './huyen-nghia/thich-danh'
import bienThe from './huyen-nghia/bien-the'
import minhTongTinNguyen from './huyen-nghia/minh-tong-tin-nguyen'
import minhTongTriDanh from './huyen-nghia/minh-tong-tri-danh'
import minhLucDung from './huyen-nghia/minh-luc-dung'
import minhGiaoTuong from './huyen-nghia/minh-giao-tuong'
import nhuThiNgaVan from './tu-phan/nhu-thi-nga-van'
import chungThanhVan from './tu-phan/chung-thanh-van'
import tonGiaBoTatChuThien from './tu-phan/ton-gia-bo-tat-chu-thien'
import bietTuTayPhuong from './tu-phan/biet-tu-tay-phuong'
import bietTuDangNoiPhap from './tu-phan/biet-tu-dang-noi-phap'
import viSaoGoiLaCucLac from './y-bao-chanh-bao/vi-sao-goi-la-cuc-lac'
import lanCanLuoiBauHangCay from './y-bao-chanh-bao/lan-can-luoi-bau-hang-cay'
import aoBauDatVangNhacTroi from './y-bao-chanh-bao/ao-bau-dat-vang-nhac-troi'
import chimBauNoiPhap from './y-bao-chanh-bao/chim-bau-noi-phap'
import nguCanNguLucThatGiac from './y-bao-chanh-bao/ngu-can-ngu-luc-that-giac'
import batChanhDao from './y-bao-chanh-bao/bat-chanh-dao'
import daoPhamBonGiao from './y-bao-chanh-bao/dao-pham-bon-giao'
import niemPhatNiemPhapNiemTang from './y-bao-chanh-bao/niem-phat-niem-phap-niem-tang'
import changPhaiToiBao from './y-bao-chanh-bao/chang-phai-toi-bao'
import gioThoiHangCay from './y-bao-chanh-bao/gio-thoi-hang-cay'
import quangMinhVoLuong from './y-bao-chanh-bao/quang-minh-vo-luong'
import thoMangVoLuong from './y-bao-chanh-bao/tho-mang-vo-luong'
import deuLaBacBatThoai from './phat-nguyen/deu-la-bac-bat-thoai'
import nenPhatNguyen from './phat-nguyen/nen-phat-nguyen'
import chapTriDanhHieu from './tri-danh/chap-tri-danh-hieu'
import vanDapTriDanh from './tri-danh/van-dap-tri-danh'
import thayLoiIchAy from './tri-danh/thay-loi-ich-ay'
import khuyenTin from './luu-thong/khuyen-tin'
import chuPhatDongNamTayBac from './luu-thong/chu-phat-dong-nam-tay-bac'
import chuPhatPhuongDuoiPhuongTren from './luu-thong/chu-phat-phuong-duoi-phuong-tren'
import chuPhatHoNiem from './luu-thong/chu-phat-ho-niem'
import khuyenNguyen from './luu-thong/khuyen-nguyen'
import khuyenHanh from './luu-thong/khuyen-hanh'
import ketKhuyen from './luu-thong/ket-khuyen'
import loiBatVaHoiHuong from './luu-thong/loi-bat-va-hoi-huong'

export default createReadingBook(
  {
    slug: 'kinh-a-di-da-yeu-giai-giang-ky',
    title: 'Phật Thuyết A Di Đà Kinh Yếu Giải Giảng Ký',
    excerpt: 'Pháp sư Tịnh Không giảng bộ Yếu Giải Kinh A Di Đà của Ngẫu Ích đại sư tại California năm 1993; cư sĩ Lưu Thừa Phù ghi chép, Như Hòa chuyển ngữ.',
    description: 'Phật Thuyết A Di Đà Kinh Yếu Giải Giảng Ký: chánh kinh, lời chú giải của Ngẫu Ích đại sư và phần giảng thuật của pháp sư Tịnh Không, từ lời tựa, năm tầng huyền nghĩa đến phần lưu thông.',
    thumbnail: '/images/courses/kinh-a-di-da-yeu-giai-giang-ky.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-a-di-da', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua, danNhap],
    },
    {
      slug: 'loi-tua-yeu-giai',
      title: 'Lời tựa sách Yếu Giải',
      chapters: [giangGiaiLoiTua],
    },
    {
      slug: 'huyen-nghia',
      title: 'Huyền nghĩa của kinh',
      chapters: [thichDanh, bienThe, minhTongTinNguyen, minhTongTriDanh, minhLucDung, minhGiaoTuong],
    },
    {
      slug: 'tu-phan',
      title: 'Chánh kinh: Phần Tự',
      chapters: [nhuThiNgaVan, chungThanhVan, tonGiaBoTatChuThien, bietTuTayPhuong, bietTuDangNoiPhap],
    },
    {
      slug: 'y-bao-chanh-bao',
      title: 'Chánh Tông: Y báo và chánh báo',
      chapters: [viSaoGoiLaCucLac, lanCanLuoiBauHangCay, aoBauDatVangNhacTroi, chimBauNoiPhap, nguCanNguLucThatGiac, batChanhDao, daoPhamBonGiao, niemPhatNiemPhapNiemTang, changPhaiToiBao, gioThoiHangCay, quangMinhVoLuong, thoMangVoLuong],
    },
    {
      slug: 'phat-nguyen',
      title: 'Chánh Tông: Khuyên phát nguyện',
      chapters: [deuLaBacBatThoai, nenPhatNguyen],
    },
    {
      slug: 'tri-danh',
      title: 'Chánh Tông: Trì danh',
      chapters: [chapTriDanhHieu, vanDapTriDanh, thayLoiIchAy],
    },
    {
      slug: 'luu-thong',
      title: 'Phần Lưu Thông',
      chapters: [khuyenTin, chuPhatDongNamTayBac, chuPhatPhuongDuoiPhuongTren, chuPhatHoNiem, khuyenNguyen, khuyenHanh, ketKhuyen, loiBatVaHoiHuong],
    },
  ],
)
