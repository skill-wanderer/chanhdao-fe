import type { Course } from '~/types/course'
import { normalizeCourseDurationMetadata } from '~/types/course'

/**
 * Course catalogue registry.
 *
 * Each course lives in its own folder for maintainability.
 * Import the course and add it to the array below.
 *
 * Structure:
 *   courses/<course-slug>/
 *     index.ts          — course metadata + module imports
 *     <module-slug>/
 *       index.ts        — module metadata + lesson imports
 *       <lesson-slug>.ts — individual lesson data
 */
import phatHocPhoThongQuyen1 from './phat-hoc-pho-thong-quyen-1'
import phatHocPhoThongQuyen2 from './phat-hoc-pho-thong-quyen-2'
import phatHocPhoThongQuyen3 from './phat-hoc-pho-thong-quyen-3'
import phatHocPhoThongQuyen4 from './phat-hoc-pho-thong-quyen-4'
import phapMonTinhDo from './phap-mon-tinh-do'
import luocGiaiKinhADiDa from './luoc-giai-kinh-a-di-da'
import kinhVoLuongTho from './kinh-vo-luong-tho'
import anQuangDaiSuGiaNgonLuc from './an-quang-dai-su-gia-ngon-luc'
import kinhADiDaYeuGiai from './kinh-a-di-da-yeu-giai'
import kinhThuLangNghiemLuocGiang from './kinh-thu-lang-nghiem-luoc-giang'
import kinhTrungBoTap1 from './kinh-trung-bo-tap-1'
import kinhTrungBoTap2 from './kinh-trung-bo-tap-2'
import kinhTrungBoTap3 from './kinh-trung-bo-tap-3'
import bayCauHoiVePhapMonTinhDo from './7-cau-hoi-ve-phap-mon-tinh-do'
import khaiThiVaPhatNguyenVangSanh from './khai-thi-va-phat-nguyen-vang-sanh'
import muonVangSanhCoMayDieuKien from './muon-vang-sanh-co-may-dieu-kien'
import nhungDiemThietYeuCuaNguoiTuTinhDo from './nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do'

const allCourses: Course[] = [
  phatHocPhoThongQuyen1,
  phatHocPhoThongQuyen2,
  phatHocPhoThongQuyen3,
  phatHocPhoThongQuyen4,
  phapMonTinhDo,
  luocGiaiKinhADiDa,
  kinhVoLuongTho,
  anQuangDaiSuGiaNgonLuc,
  kinhADiDaYeuGiai,
  kinhThuLangNghiemLuocGiang,
  kinhTrungBoTap1,
  kinhTrungBoTap2,
  kinhTrungBoTap3,
  bayCauHoiVePhapMonTinhDo,
  khaiThiVaPhatNguyenVangSanh,
  muonVangSanhCoMayDieuKien,
  nhungDiemThietYeuCuaNguoiTuTinhDo,
].map(normalizeCourseDurationMetadata)

export default allCourses
