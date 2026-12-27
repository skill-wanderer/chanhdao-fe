import { createReadingBook } from '../reading-book'
import tamMuoiThuTamTatCaThanChungSinhKhacBietPhan1 from './quyen-42/tam-muoi-thu-tam-tat-ca-than-chung-sinh-khac-biet-phan-1'
import tamMuoiThuTamTatCaThanChungSinhKhacBietPhan2 from './quyen-42/tam-muoi-thu-tam-tat-ca-than-chung-sinh-khac-biet-phan-2'
import tamMuoiThuChinTuTaiPhapGioiPhan1 from './quyen-42/tam-muoi-thu-chin-tu-tai-phap-gioi-phan-1'
import tamMuoiThuChinTuTaiPhapGioiPhan2 from './quyen-42/tam-muoi-thu-chin-tu-tai-phap-gioi-phan-2'
import tamMuoiThuMuoiVoNgaiLuanPhan1 from './quyen-43/tam-muoi-thu-muoi-vo-ngai-luan-phan-1'
import tamMuoiThuMuoiVoNgaiLuanPhan2 from './quyen-43/tam-muoi-thu-muoi-vo-ngai-luan-phan-2'
import tamMuoiThuMuoiVoNgaiLuanPhan3 from './quyen-43/tam-muoi-thu-muoi-vo-ngai-luan-phan-3'
import tamMuoiThuMuoiVoNgaiLuanPhan4 from './quyen-43/tam-muoi-thu-muoi-vo-ngai-luan-phan-4'
import tamMuoiThuMuoiVoNgaiLuanPhan5 from './quyen-43/tam-muoi-thu-muoi-vo-ngai-luan-phan-5'
import tamMuoiThuMuoiVoNgaiLuanPhan6 from './quyen-43/tam-muoi-thu-muoi-vo-ngai-luan-phan-6'
import pham28ThapThongPhan1 from './quyen-44/pham-28-thap-thong-phan-1'
import pham28ThapThongPhan2 from './quyen-44/pham-28-thap-thong-phan-2'
import pham28ThapThongPhan3 from './quyen-44/pham-28-thap-thong-phan-3'
import pham29ThapNhanPhan1 from './quyen-44/pham-29-thap-nhan-phan-1'
import pham29ThapNhanPhan2 from './quyen-44/pham-29-thap-nhan-phan-2'
import pham29ThapNhanPhan3 from './quyen-44/pham-29-thap-nhan-phan-3'
import pham29ThapNhanPhan4 from './quyen-44/pham-29-thap-nhan-phan-4'
import pham29ThapNhanPhan5 from './quyen-44/pham-29-thap-nhan-phan-5'
import pham30ATangKyPhan1 from './quyen-45/pham-30-a-tang-ky-phan-1'
import pham30ATangKyPhan2 from './quyen-45/pham-30-a-tang-ky-phan-2'
import pham30ATangKyPhan3 from './quyen-45/pham-30-a-tang-ky-phan-3'
import pham31ThoLuongCuaNhuLai from './quyen-45/pham-31-tho-luong-cua-nhu-lai'
import pham32TruXuCuaCacBoTat from './quyen-45/pham-32-tru-xu-cua-cac-bo-tat'
import hoiHuongCongDuc from './quyen-45/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-17',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 17',
    excerpt: 'Thập Định tiếp theo, Thập Thông, Thập Nhẫn, A Tăng Kỳ, Thọ Lượng và Trụ Xứ Của Các Bồ Tát.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 17 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-17.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-42',
      title: 'Quyển 42',
      chapters: [tamMuoiThuTamTatCaThanChungSinhKhacBietPhan1, tamMuoiThuTamTatCaThanChungSinhKhacBietPhan2, tamMuoiThuChinTuTaiPhapGioiPhan1, tamMuoiThuChinTuTaiPhapGioiPhan2],
    },
    {
      slug: 'quyen-43',
      title: 'Quyển 43',
      chapters: [tamMuoiThuMuoiVoNgaiLuanPhan1, tamMuoiThuMuoiVoNgaiLuanPhan2, tamMuoiThuMuoiVoNgaiLuanPhan3, tamMuoiThuMuoiVoNgaiLuanPhan4, tamMuoiThuMuoiVoNgaiLuanPhan5, tamMuoiThuMuoiVoNgaiLuanPhan6],
    },
    {
      slug: 'quyen-44',
      title: 'Quyển 44',
      chapters: [pham28ThapThongPhan1, pham28ThapThongPhan2, pham28ThapThongPhan3, pham29ThapNhanPhan1, pham29ThapNhanPhan2, pham29ThapNhanPhan3, pham29ThapNhanPhan4, pham29ThapNhanPhan5],
    },
    {
      slug: 'quyen-45',
      title: 'Quyển 45',
      chapters: [pham30ATangKyPhan1, pham30ATangKyPhan2, pham30ATangKyPhan3, pham31ThoLuongCuaNhuLai, pham32TruXuCuaCacBoTat, hoiHuongCongDuc],
    },
  ],
)
