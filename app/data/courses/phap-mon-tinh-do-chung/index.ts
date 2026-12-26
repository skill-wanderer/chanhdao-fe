// Front matter and appendix printed in every volume of Pháp Môn Tịnh Độ.
import type { ReadingBookPart } from '../reading-book'
import loiNgo from './loi-ngo'
import loiNoiDau from './loi-noi-dau'
import cauHoi from './7-cau-hoi'
import quanVoThuong from './quan-vo-thuong'
import cuocDoiSuGiacKhang from './cuoc-doi-su-giac-khang'
import khaiThiPhatNguyen from './khai-thi-phat-nguyen'

export const moDau: ReadingBookPart = {
  slug: 'mo-dau',
  title: 'Mở đầu',
  chapters: [loiNgo, loiNoiDau],
}

export const phuLuc: ReadingBookPart = {
  slug: 'phu-luc',
  title: 'Phụ lục',
  chapters: [cauHoi, quanVoThuong, cuocDoiSuGiacKhang, khaiThiPhatNguyen],
}
