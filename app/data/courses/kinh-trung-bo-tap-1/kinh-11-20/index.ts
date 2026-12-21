import type { Module } from '~/types/course'

import kinh11TieuKinhSuTuHong from './kinh-11-tieu-kinh-su-tu-hong'
import kinh12DaiKinhSuTuHong from './kinh-12-dai-kinh-su-tu-hong'
import kinh13DaiKinhKhoUan from './kinh-13-dai-kinh-kho-uan'
import kinh14TieuKinhKhoUan from './kinh-14-tieu-kinh-kho-uan'
import kinh15TuLuong from './kinh-15-tu-luong'
import kinh16TamHoangVu from './kinh-16-tam-hoang-vu'
import kinh17KhuRung from './kinh-17-khu-rung'
import kinh18MatHoan from './kinh-18-mat-hoan'
import kinh19SongTam from './kinh-19-song-tam'
import kinh20AnTruTam from './kinh-20-an-tru-tam'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-1-kinh-11-20',
  slug: 'kinh-11-20',
  title: 'Kinh 11 – 20',
  order: 3,
  lessons: [
    kinh11TieuKinhSuTuHong,
    kinh12DaiKinhSuTuHong,
    kinh13DaiKinhKhoUan,
    kinh14TieuKinhKhoUan,
    kinh15TuLuong,
    kinh16TamHoangVu,
    kinh17KhuRung,
    kinh18MatHoan,
    kinh19SongTam,
    kinh20AnTruTam,
  ],
}

export default moduleData
