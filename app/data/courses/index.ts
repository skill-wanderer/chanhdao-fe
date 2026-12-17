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
].map(normalizeCourseDurationMetadata)

export default allCourses
