import { createReadingBook } from '../reading-book'
import deTu from './mo-dau/de-tu'
import c1ViSaoVinhMinhDaiSuTuThienMaKhenTinhDo from './hoi-dap/1-vi-sao-vinh-minh-dai-su-tu-thien-ma-khen-tinh-do'
import c2NguoiNgoDatTrongThienTongCoCauSanhTayPhuongChang from './hoi-dap/2-nguoi-ngo-dat-trong-thien-tong-co-cau-sanh-tay-phuong-chang'
import c3BacNgoDaoSaoKhongOLaiDoSanhMaCauVeTinhDo from './hoi-dap/3-bac-ngo-dao-sao-khong-o-lai-do-sanh-ma-cau-ve-tinh-do'
import c4DiDaBanTanhTinhDoDuyTam from './hoi-dap/4-di-da-ban-tanh-tinh-do-duy-tam'
import c5TinhUeDungThongSaoTaBaLaiLaCoiUe from './hoi-dap/5-tinh-ue-dung-thong-sao-ta-ba-lai-la-coi-ue'
import c6NguoiConMeLamSaoDuocThanhTinh from './hoi-dap/6-nguoi-con-me-lam-sao-duoc-thanh-tinh'
import c7DaiKhaiVePhapMonTinhDo from './hoi-dap/7-dai-khai-ve-phap-mon-tinh-do'
import c8ViSaoDucPhoHienKhuyenThienTaiSanhVeCucLac from './hoi-dap/8-vi-sao-duc-pho-hien-khuyen-thien-tai-sanh-ve-cuc-lac'
import c9QuanTuongVaUcNiemSuCamTuongKhacNhauChang from './hoi-dap/9-quan-tuong-va-uc-niem-su-cam-tuong-khac-nhau-chang'
import c10CucLacLaCoiDongCuSaoNoiCoViSanhNoiBaoDo from './hoi-dap/10-cuc-lac-la-coi-dong-cu-sao-noi-co-vi-sanh-noi-bao-do'
import c11TaBaDuBonDoCanChiCauSanhCucLac from './hoi-dap/11-ta-ba-du-bon-do-can-chi-cau-sanh-cuc-lac'
import c12ViSaoRiengKhenCoiCucLac from './hoi-dap/12-vi-sao-rieng-khen-coi-cuc-lac'
import c13ViSaoRiengSuyCuDucADiDa from './hoi-dap/13-vi-sao-rieng-suy-cu-duc-a-di-da'
import c14ConLongChanUaLayBoThiCoLoiChang from './hoi-dap/14-con-long-chan-ua-lay-bo-thi-co-loi-chang'
import c15VangSanhCoTraiVoiLyVoSanhChang from './hoi-dap/15-vang-sanh-co-trai-voi-ly-vo-sanh-chang'
import c16CucLacXaMuoiMuonUcCoiLamSaoDenDuoc from './hoi-dap/16-cuc-lac-xa-muoi-muon-uc-coi-lam-sao-den-duoc'
import c17PhamPhuNghichAcLamChungCungDuocVangSanhSao from './hoi-dap/17-pham-phu-nghich-ac-lam-chung-cung-duoc-vang-sanh-sao'
import c18ToiChuaTieuMaNiemPhatCoDuocVangSanh from './hoi-dap/18-toi-chua-tieu-ma-niem-phat-co-duoc-vang-sanh'
import c19DoiNghiepVangSanhCungDuocBatThoiChang from './hoi-dap/19-doi-nghiep-vang-sanh-cung-duoc-bat-thoi-chang'
import c20DoiSapChetMoiNiemPhatCoDuocChang from './hoi-dap/20-doi-sap-chet-moi-niem-phat-co-duoc-chang'
import c21GiuLongTinhTienKhongThoiLui from './hoi-dap/21-giu-long-tinh-tien-khong-thoi-lui'
import c22NguoiBanViecDoiTuTapTheNao from './hoi-dap/22-nguoi-ban-viec-doi-tu-tap-the-nao'
import c23PhuongChamNiemPhatVaPhapThapNiem from './hoi-dap/23-phuong-cham-niem-phat-va-phap-thap-niem'
import c24NguoiXuatTheDungCongTheNao from './hoi-dap/24-nguoi-xuat-the-dung-cong-the-nao'
import c25ChuyenTriDanhHieuCoHopCanKhiChang from './hoi-dap/25-chuyen-tri-danh-hieu-co-hop-can-khi-chang'
import c26LamSaoChoNiemNiemNoiNhau from './hoi-dap/26-lam-sao-cho-niem-niem-noi-nhau'
import loiPhuVaDeBat from './phu-luc/loi-phu-va-de-bat'

export default createReadingBook(
  {
    slug: 'tinh-do-hoac-van',
    title: 'Tịnh Độ Hoặc Vấn',
    excerpt: 'Hai mươi sáu câu hỏi đáp của Thiền sư Thiên Như Duy Tắc giải những mối nghi về pháp môn Tịnh Độ, Hòa thượng Thích Thiền Tâm dịch.',
    description: 'Một Thiền khách đến hỏi, Thiên Như lão nhơn đáp: vì sao người ngộ đạo còn cầu sanh Tây Phương, Di Đà bản tánh và Tịnh Độ duy tâm nghĩa là gì, và người bận việc đời nên niệm Phật ra sao.',
    thumbnail: '/images/courses/tinh-do-hoac-van.jpg',
    instructor: 'Thiền sư Thiên Như Duy Tắc',
    tags: ['tinh-do', 'hoi-dap', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [deTu],
    },
    {
      slug: 'hoi-dap',
      title: 'Hỏi Đáp',
      chapters: [c1ViSaoVinhMinhDaiSuTuThienMaKhenTinhDo, c2NguoiNgoDatTrongThienTongCoCauSanhTayPhuongChang, c3BacNgoDaoSaoKhongOLaiDoSanhMaCauVeTinhDo, c4DiDaBanTanhTinhDoDuyTam, c5TinhUeDungThongSaoTaBaLaiLaCoiUe, c6NguoiConMeLamSaoDuocThanhTinh, c7DaiKhaiVePhapMonTinhDo, c8ViSaoDucPhoHienKhuyenThienTaiSanhVeCucLac, c9QuanTuongVaUcNiemSuCamTuongKhacNhauChang, c10CucLacLaCoiDongCuSaoNoiCoViSanhNoiBaoDo, c11TaBaDuBonDoCanChiCauSanhCucLac, c12ViSaoRiengKhenCoiCucLac, c13ViSaoRiengSuyCuDucADiDa, c14ConLongChanUaLayBoThiCoLoiChang, c15VangSanhCoTraiVoiLyVoSanhChang, c16CucLacXaMuoiMuonUcCoiLamSaoDenDuoc, c17PhamPhuNghichAcLamChungCungDuocVangSanhSao, c18ToiChuaTieuMaNiemPhatCoDuocVangSanh, c19DoiNghiepVangSanhCungDuocBatThoiChang, c20DoiSapChetMoiNiemPhatCoDuocChang, c21GiuLongTinhTienKhongThoiLui, c22NguoiBanViecDoiTuTapTheNao, c23PhuongChamNiemPhatVaPhapThapNiem, c24NguoiXuatTheDungCongTheNao, c25ChuyenTriDanhHieuCoHopCanKhiChang, c26LamSaoChoNiemNiemNoiNhau],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [loiPhuVaDeBat],
    },
  ],
)
