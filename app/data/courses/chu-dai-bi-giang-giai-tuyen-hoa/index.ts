import { createReadingBook } from '../reading-book'
import loiTuaVaThanChu from './mo-dau/loi-tua-va-than-chu'
import loiGiangMoDauVaCau113 from './chu-dai-bi/loi-giang-mo-dau-va-cau-1-13'
import cau1424 from './chu-dai-bi/cau-14-24'
import cau2537 from './chu-dai-bi/cau-25-37'
import cau3848 from './chu-dai-bi/cau-38-48'
import cau4984 from './chu-dai-bi/cau-49-84'
import muoiPhapGioi from './muoi-phap-gioi/muoi-phap-gioi'
import phapGioiCuaPhat from './muoi-phap-gioi/phap-gioi-cua-phat'
import phapGioiCuaBoTat from './muoi-phap-gioi/phap-gioi-cua-bo-tat'
import phapGioiCuaDuyenGiac from './muoi-phap-gioi/phap-gioi-cua-duyen-giac'
import phapGioiCuaThanhVan from './muoi-phap-gioi/phap-gioi-cua-thanh-van'
import phapGioiCuaTroi from './muoi-phap-gioi/phap-gioi-cua-troi'
import phapGioiCuaATuLa from './muoi-phap-gioi/phap-gioi-cua-a-tu-la'
import phapGioiCuaLoaiNguoi from './muoi-phap-gioi/phap-gioi-cua-loai-nguoi'
import phapGioiCuaSucSinh from './muoi-phap-gioi/phap-gioi-cua-suc-sinh'
import phapGioiCuaNgaQuy from './muoi-phap-gioi/phap-gioi-cua-nga-quy'
import phapGioiCuaDiaNguc from './muoi-phap-gioi/phap-gioi-cua-dia-nguc'
import thapGioiNhatTam from './muoi-phap-gioi/thap-gioi-nhat-tam'
import nhuYMaNu from './phu-luc/nhu-y-ma-nu'
import keHoiHuongCongDuc from './phu-luc/ke-hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'chu-dai-bi-giang-giai-tuyen-hoa',
    title: 'Chú Đại Bi Giảng Giải',
    excerpt: 'Hòa thượng Tuyên Hóa giảng tám mươi bốn câu Chú Đại Bi, mười pháp giới không lìa một tâm niệm và chuyện Như Ý Ma Nữ.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Chú Đại Bi từng câu, kèm tranh bốn mươi hai Thủ Nhãn, tiếp theo là Mười pháp giới không lìa một tâm niệm và chuyện Như Ý Ma Nữ. Thầy Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/chu-dai-bi-giang-giai-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['chu-dai-bi', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTuaVaThanChu],
    },
    {
      slug: 'chu-dai-bi',
      title: 'Giảng giải Chú Đại Bi',
      chapters: [loiGiangMoDauVaCau113, cau1424, cau2537, cau3848, cau4984],
    },
    {
      slug: 'muoi-phap-gioi',
      title: 'Mười pháp giới',
      chapters: [muoiPhapGioi, phapGioiCuaPhat, phapGioiCuaBoTat, phapGioiCuaDuyenGiac, phapGioiCuaThanhVan, phapGioiCuaTroi, phapGioiCuaATuLa, phapGioiCuaLoaiNguoi, phapGioiCuaSucSinh, phapGioiCuaNgaQuy, phapGioiCuaDiaNguc, thapGioiNhatTam],
    },
    {
      slug: 'phu-luc',
      title: 'Như Ý Ma Nữ và hồi hướng',
      chapters: [nhuYMaNu, keHoiHuongCongDuc],
    },
  ],
)
