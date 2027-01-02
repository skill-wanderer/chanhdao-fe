import { createReadingBook } from '../reading-book'
import loiPhiLo from './mo-dau/loi-phi-lo'
import thuDeVaChuongYeu from './mo-dau/thu-de-va-chuong-yeu'
import mucAMonTinhDoMotPhapHopThoiCo from './chuong-i-de-nhat-yeu-niem-phat-phai-vi-thoat-sanh-tu/muc-a-mon-tinh-do-mot-phap-hop-thoi-co'
import mucBMonTinhDoVoiVanDeSanhTu from './chuong-i-de-nhat-yeu-niem-phat-phai-vi-thoat-sanh-tu/muc-b-mon-tinh-do-voi-van-de-sanh-tu'
import mucCBietKhoPhaiYThucDenSuGiaiThoat from './chuong-i-de-nhat-yeu-niem-phat-phai-vi-thoat-sanh-tu/muc-c-biet-kho-phai-y-thuc-den-su-giai-thoat'
import mucALuanVeBoDeTam from './chuong-ii-de-nhi-yeu-niem-phat-phai-phat-long-bo-de/muc-a-luan-ve-bo-de-tam'
import mucBNhungCongHanhCuaBoDeTam from './chuong-ii-de-nhi-yeu-niem-phat-phai-phat-long-bo-de/muc-b-nhung-cong-hanh-cua-bo-de-tam'
import mucCBaSuKienThietYeuDoiVoiBoDeTam from './chuong-ii-de-nhi-yeu-niem-phat-phai-phat-long-bo-de/muc-c-ba-su-kien-thiet-yeu-doi-voi-bo-de-tam'
import mucALongTinCuaVaoTinhDo from './chuong-iii-de-tam-yeu-niem-phat-phai-dut-tru-long-nghi/muc-a-long-tin-cua-vao-tinh-do'
import mucBGiaiThichCacDieuNghi from './chuong-iii-de-tam-yeu-niem-phat-phai-dut-tru-long-nghi/muc-b-giai-thich-cac-dieu-nghi'
import mucANguyenThietDongLucChanhCuaSuVangSanh from './chuong-iv-de-tu-yeu-niem-phat-phai-quyet-dinh-nguyen-vang-sa/muc-a-nguyen-thiet-dong-luc-chanh-cua-su-vang-sanh'
import mucBGioiThieuLoiVanPhatNguyenCuaTienNhon from './chuong-iv-de-tu-yeu-niem-phat-phai-quyet-dinh-nguyen-vang-sa/muc-b-gioi-thieu-loi-van-phat-nguyen-cua-tien-nhon'
import mucAMonNiemPhatVoiTuDoatVaTuHanh from './chuong-v-de-ngu-yeu-niem-phat-phai-hanh-tri-cho-thiet-that/muc-a-mon-niem-phat-voi-tu-doat-va-tu-hanh'
import mucBKhaiLuanVeCacPhuongPhapNiemPhat from './chuong-v-de-ngu-yeu-niem-phat-phai-hanh-tri-cho-thiet-that/muc-b-khai-luan-ve-cac-phuong-phap-niem-phat'
import mucCDiVaoDuongLoiThatHanh from './chuong-v-de-ngu-yeu-niem-phat-phai-hanh-tri-cho-thiet-that/muc-c-di-vao-duong-loi-that-hanh'
import mucALuocDamVeThamPhienNao from './chuong-vi-de-luc-yeu-niem-phat-phai-doan-tuyet-phien-nao/muc-a-luoc-dam-ve-tham-phien-nao'
import mucBLuocDamVeSanPhienNao from './chuong-vi-de-luc-yeu-niem-phat-phai-doan-tuyet-phien-nao/muc-b-luoc-dam-ve-san-phien-nao'
import mucCLuocDamVeSiPhienNao from './chuong-vi-de-luc-yeu-niem-phat-phai-doan-tuyet-phien-nao/muc-c-luoc-dam-ve-si-phien-nao'
import mucANenDinhKyKietThat from './chuong-vii-de-that-yeu-niem-phat-phai-khac-ky-cau-chung-nghi/muc-a-nen-dinh-ky-kiet-that'
import mucBQuyetDinhCauNghiem from './chuong-vii-de-that-yeu-niem-phat-phai-khac-ky-cau-chung-nghi/muc-b-quyet-dinh-cau-nghiem'
import mucCCanhGioiPhatHien from './chuong-vii-de-that-yeu-niem-phat-phai-khac-ky-cau-chung-nghi/muc-c-canh-gioi-phat-hien'
import mucAYeuDiemCuaMonTinhDo from './chuong-viii-de-bat-yeu-niem-phat-phai-ben-lau-khong-gian-doa/muc-a-yeu-diem-cua-mon-tinh-do'
import mucBLamTheNaoNiemDuocBenLau from './chuong-viii-de-bat-yeu-niem-phat-phai-ben-lau-khong-gian-doa/muc-b-lam-the-nao-niem-duoc-ben-lau'
import mucCTinhDoMonGiaiThoatDacBiet from './chuong-viii-de-bat-yeu-niem-phat-phai-ben-lau-khong-gian-doa/muc-c-tinh-do-mon-giai-thoat-dac-biet'
import mucANoiLuocVeCacDuyenKhao from './chuong-ix-de-cuu-yeu-niem-phat-phai-an-nhan-cac-chuong-duyen/muc-a-noi-luoc-ve-cac-duyen-khao'
import mucBPhuongThucHoaGiaiChuongDuyen from './chuong-ix-de-cuu-yeu-niem-phat-phai-an-nhan-cac-chuong-duyen/muc-b-phuong-thuc-hoa-giai-chuong-duyen'
import mucCNhungGuongVeSuAnNhan from './chuong-ix-de-cuu-yeu-niem-phat-phai-an-nhan-cac-chuong-duyen/muc-c-nhung-guong-ve-su-an-nhan'
import mucANhungDuBiCanThietChoLucLamChung from './chuong-x-de-thap-yeu-niem-phat-phai-du-bi-luc-lam-chung/muc-a-nhung-du-bi-can-thiet-cho-luc-lam-chung'
import mucBSuKhanYeuLucLamChung from './chuong-x-de-thap-yeu-niem-phat-phai-du-bi-luc-lam-chung/muc-b-su-khan-yeu-luc-lam-chung'
import mucCDieuKhanYeuSauKhiManPhan from './chuong-x-de-thap-yeu-niem-phat-phai-du-bi-luc-lam-chung/muc-c-dieu-khan-yeu-sau-khi-man-phan'
import loiSauCung from './loi-sau-cung/loi-sau-cung'

export default createReadingBook(
  {
    slug: 'niem-phat-thap-yeu',
    title: 'Niệm Phật Thập Yếu',
    excerpt: 'Mười điều thiết yếu của pháp môn niệm Phật, Hòa thượng Thích Thiền Tâm soạn.',
    description: 'Mười chương về pháp môn niệm Phật: thoát sanh tử, phát tâm Bồ Đề, dứt nghi, nguyện vãng sanh, hành trì thiết thật, đoạn phiền não, cầu chứng nghiệm, bền lâu, nhẫn chướng duyên và chuẩn bị lúc lâm chung.',
    thumbnail: '/images/courses/niem-phat-thap-yeu.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['tinh-do', 'niem-phat', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiPhiLo, thuDeVaChuongYeu],
    },
    {
      slug: 'chuong-i-de-nhat-yeu-niem-phat-phai-vi-thoat-sanh-tu',
      title: 'Chương I: Đệ Nhất Yếu – Niệm Phật Phải Vì Thoát Sanh Tử',
      chapters: [mucAMonTinhDoMotPhapHopThoiCo, mucBMonTinhDoVoiVanDeSanhTu, mucCBietKhoPhaiYThucDenSuGiaiThoat],
    },
    {
      slug: 'chuong-ii-de-nhi-yeu-niem-phat-phai-phat-long-bo-de',
      title: 'Chương II: Đệ Nhị Yếu – Niệm Phật Phải Phát Lòng Bồ Đề',
      chapters: [mucALuanVeBoDeTam, mucBNhungCongHanhCuaBoDeTam, mucCBaSuKienThietYeuDoiVoiBoDeTam],
    },
    {
      slug: 'chuong-iii-de-tam-yeu-niem-phat-phai-dut-tru-long-nghi',
      title: 'Chương III: Đệ Tam Yếu – Niệm Phật Phải Dứt Trừ Lòng Nghi',
      chapters: [mucALongTinCuaVaoTinhDo, mucBGiaiThichCacDieuNghi],
    },
    {
      slug: 'chuong-iv-de-tu-yeu-niem-phat-phai-quyet-dinh-nguyen-vang-sa',
      title: 'Chương IV: Đệ Tứ Yếu – Niệm Phật Phải Quyết Định Nguyện Vãng Sanh',
      chapters: [mucANguyenThietDongLucChanhCuaSuVangSanh, mucBGioiThieuLoiVanPhatNguyenCuaTienNhon],
    },
    {
      slug: 'chuong-v-de-ngu-yeu-niem-phat-phai-hanh-tri-cho-thiet-that',
      title: 'Chương V: Đệ Ngũ Yếu – Niệm Phật Phải Hành Trì Cho Thiết Thật',
      chapters: [mucAMonNiemPhatVoiTuDoatVaTuHanh, mucBKhaiLuanVeCacPhuongPhapNiemPhat, mucCDiVaoDuongLoiThatHanh],
    },
    {
      slug: 'chuong-vi-de-luc-yeu-niem-phat-phai-doan-tuyet-phien-nao',
      title: 'Chương VI: Đệ Lục Yếu – Niệm Phật Phải Đoạn Tuyệt Phiền Não',
      chapters: [mucALuocDamVeThamPhienNao, mucBLuocDamVeSanPhienNao, mucCLuocDamVeSiPhienNao],
    },
    {
      slug: 'chuong-vii-de-that-yeu-niem-phat-phai-khac-ky-cau-chung-nghi',
      title: 'Chương VII: Đệ Thất Yếu – Niệm Phật Phải Khắc Kỳ Cầu Chứng Nghiệm',
      chapters: [mucANenDinhKyKietThat, mucBQuyetDinhCauNghiem, mucCCanhGioiPhatHien],
    },
    {
      slug: 'chuong-viii-de-bat-yeu-niem-phat-phai-ben-lau-khong-gian-doa',
      title: 'Chương VIII: Đệ Bát Yếu – Niệm Phật Phải Bền Lâu Không Gián Đoạn',
      chapters: [mucAYeuDiemCuaMonTinhDo, mucBLamTheNaoNiemDuocBenLau, mucCTinhDoMonGiaiThoatDacBiet],
    },
    {
      slug: 'chuong-ix-de-cuu-yeu-niem-phat-phai-an-nhan-cac-chuong-duyen',
      title: 'Chương IX: Đệ Cửu Yếu – Niệm Phật Phải An Nhẫn Các Chướng Duyên',
      chapters: [mucANoiLuocVeCacDuyenKhao, mucBPhuongThucHoaGiaiChuongDuyen, mucCNhungGuongVeSuAnNhan],
    },
    {
      slug: 'chuong-x-de-thap-yeu-niem-phat-phai-du-bi-luc-lam-chung',
      title: 'Chương X: Đệ Thập Yếu – Niệm Phật Phải Dự Bị Lúc Lâm Chung',
      chapters: [mucANhungDuBiCanThietChoLucLamChung, mucBSuKhanYeuLucLamChung, mucCDieuKhanYeuSauKhiManPhan],
    },
    {
      slug: 'loi-sau-cung',
      title: 'Lời Sau Cùng',
      chapters: [loiSauCung],
    },
  ],
)
