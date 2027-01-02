import { createReadingBook } from '../reading-book'
import loiMoDau from './tinh-do-thap-nghi-luan/loi-mo-dau'
import c1ViSaoBoTatDaiBiLaiCauSanhTinhDo from './tinh-do-thap-nghi-luan/1-vi-sao-bo-tat-dai-bi-lai-cau-sanh-tinh-do'
import c2PhapVonVoSanhSaoConCauSanhCucLac from './tinh-do-thap-nghi-luan/2-phap-von-vo-sanh-sao-con-cau-sanh-cuc-lac'
import c3SaoRiengCauTinhDoCuaMotDucPhat from './tinh-do-thap-nghi-luan/3-sao-rieng-cau-tinh-do-cua-mot-duc-phat'
import c4ViSaoRiengNiemDucADiDa from './tinh-do-thap-nghi-luan/4-vi-sao-rieng-niem-duc-a-di-da'
import c5PhamPhuNghiepNangLamSaoVangSanh from './tinh-do-thap-nghi-luan/5-pham-phu-nghiep-nang-lam-sao-vang-sanh'
import c6PhienNaoConKhoiSaoGoiLaBatThoi from './tinh-do-thap-nghi-luan/6-phien-nao-con-khoi-sao-goi-la-bat-thoi'
import c7SaoKhongCauSanhCoiDauSuat from './tinh-do-thap-nghi-luan/7-sao-khong-cau-sanh-coi-dau-suat'
import c8ToiNangNhieuDoiMuoiNiemSaoDuocVangSanh from './tinh-do-thap-nghi-luan/8-toi-nang-nhieu-doi-muoi-niem-sao-duoc-vang-sanh'
import c9CucLacXaMuoiMuonUcCoiAiDenDuoc from './tinh-do-thap-nghi-luan/9-cuc-lac-xa-muoi-muon-uc-coi-ai-den-duoc'
import c10MuonVangSanhPhaiLamNhungNghiepGi from './tinh-do-thap-nghi-luan/10-muon-vang-sanh-phai-lam-nhung-nghiep-gi'
import phuLucLoiIchCuaViecNiemPhat from './tinh-do-thap-nghi-luan/phu-luc-loi-ich-cua-viec-niem-phat'

export default createReadingBook(
  {
    slug: 'tinh-do-thap-nghi-luan',
    title: 'Tịnh Độ Thập Nghi Luận',
    excerpt: 'Trí Giả đại sư giải đáp mười mối nghi thường gặp về pháp môn Tịnh Độ.',
    description: 'Bản dịch của Hòa thượng Thích Thiền Tâm: mười câu hỏi đáp của Trí Giả đại sư về việc cầu sanh Cực Lạc, kèm phụ lục về lợi ích của việc niệm Phật.',
    thumbnail: '/images/courses/tinh-do-thap-nghi-luan.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['luan', 'tinh-do', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'tinh-do-thap-nghi-luan',
      title: 'Tịnh Độ Thập Nghi Luận',
      chapters: [loiMoDau, c1ViSaoBoTatDaiBiLaiCauSanhTinhDo, c2PhapVonVoSanhSaoConCauSanhCucLac, c3SaoRiengCauTinhDoCuaMotDucPhat, c4ViSaoRiengNiemDucADiDa, c5PhamPhuNghiepNangLamSaoVangSanh, c6PhienNaoConKhoiSaoGoiLaBatThoi, c7SaoKhongCauSanhCoiDauSuat, c8ToiNangNhieuDoiMuoiNiemSaoDuocVangSanh, c9CucLacXaMuoiMuonUcCoiAiDenDuoc, c10MuonVangSanhPhaiLamNhungNghiepGi, phuLucLoiIchCuaViecNiemPhat],
    },
  ],
)
