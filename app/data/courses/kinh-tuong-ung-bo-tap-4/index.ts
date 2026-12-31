import { createReadingBook } from '../reading-book'
import c35IPhamVoThuong from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-nhat/35-i-pham-vo-thuong'
import c35IiPhamSongDoi from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-nhat/35-ii-pham-song-doi'
import c35IiiPhamTatCa from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-nhat/35-iii-pham-tat-ca'
import c35IvPhamSanhPhap from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-nhat/35-iv-pham-sanh-phap'
import c35VPhamVoThuong from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-nhat/35-v-pham-vo-thuong'
import c35IPhamVoMinh from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-hai/35-i-pham-vo-minh'
import c35IiPhamMigajala from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-hai/35-ii-pham-migajala'
import c35IiiPhamBenh from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-hai/35-iii-pham-benh'
import c35IvPhamChanna from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-hai/35-iv-pham-channa'
import c35VPhamTuBo from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-hai/35-v-pham-tu-bo'
import c35IPhamAnOnKhoiCacKhoAch from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-ba/35-i-pham-an-on-khoi-cac-kho-ach'
import c35IiPhamTheGioiDucCongDuc from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-ba/35-ii-pham-the-gioi-duc-cong-duc'
import c35IiiPhamGiaChu from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-ba/35-iii-pham-gia-chu'
import c35IvPhamDevadaha from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-ba/35-iv-pham-devadaha'
import c35VMoiVaCu from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-ba/35-v-moi-va-cu'
import c35IPhamDuyetHyTieuTan from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-tu/35-i-pham-duyet-hy-tieu-tan'
import c35IiPhamSauMuoiLuocThuyet from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-tu/35-ii-pham-sau-muoi-luoc-thuyet'
import c35IiiPhamBien from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-tu/35-iii-pham-bien'
import c35IvPhamRanDoc from './35-tuong-ung-sau-xu-nam-muoi-kinh-thu-tu/35-iv-pham-ran-doc'
import c36PhanMotPhamCoKe from './36-tuong-ung-tho/36-phan-mot-pham-co-ke'
import c36PhanHaiPhamSongMotMinh from './36-tuong-ung-tho/36-phan-hai-pham-song-mot-minh'
import c36PhanBaPhamMotTramLeTamPhapMon from './36-tuong-ung-tho/36-phan-ba-pham-mot-tram-le-tam-phap-mon'
import c37PhanMotPhamTrungLuoc from './37-tuong-ung-nu-nhan/37-phan-mot-pham-trung-luoc'
import c37PhanHaiPhamTrungLuoc from './37-tuong-ung-nu-nhan/37-phan-hai-pham-trung-luoc'
import c37PhanBaPhamCacSucManh from './37-tuong-ung-nu-nhan/37-phan-ba-pham-cac-suc-manh'
import c38TuongUngJambukhadaka from './38-tuong-ung-jambukhadaka/38-tuong-ung-jambukhadaka'
import c39TuongUngSamandaka from './39-tuong-ung-samandaka/39-tuong-ung-samandaka'
import c40TuongUngMoggalana from './40-tuong-ung-moggalana/40-tuong-ung-moggalana'
import c41TuongUngTam from './41-tuong-ung-tam/41-tuong-ung-tam'
import c42TuongUngThonTruong from './42-tuong-ung-thon-truong/42-tuong-ung-thon-truong'
import c43PhanMotPhamMot from './43-tuong-ung-vo-vi/43-phan-mot-pham-mot'
import c43PhanHaiPhamHai from './43-tuong-ung-vo-vi/43-phan-hai-pham-hai'
import c44TuongUngKhongThuyet from './44-tuong-ung-khong-thuyet/44-tuong-ung-khong-thuyet'

export default createReadingBook(
  {
    slug: 'kinh-tuong-ung-bo-tap-4',
    title: 'Kinh Tương Ưng Bộ – Tập 4',
    excerpt: 'Thiên Sáu Xứ: 10 tương ưng của Tương Ưng Bộ Kinh (Saṃyutta Nikāya), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tương Ưng Bộ – Tập 4 (Saṃyutta Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 4 là Thiên Sáu Xứ, gồm 10 tương ưng, từ Tương Ưng Sáu Xứ đến Tương Ưng Không Thuyết (tương ưng 35–44).',
    thumbnail: '/images/courses/kinh-tuong-ung-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tuong-ung-bo', 'samyutta-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: '35-tuong-ung-sau-xu-nam-muoi-kinh-thu-nhat',
      title: '35. Tương Ưng Sáu Xứ – Năm Mươi Kinh Thứ Nhất',
      chapters: [c35IPhamVoThuong, c35IiPhamSongDoi, c35IiiPhamTatCa, c35IvPhamSanhPhap, c35VPhamVoThuong],
    },
    {
      slug: '35-tuong-ung-sau-xu-nam-muoi-kinh-thu-hai',
      title: '35. Tương Ưng Sáu Xứ – Năm Mươi Kinh Thứ Hai',
      chapters: [c35IPhamVoMinh, c35IiPhamMigajala, c35IiiPhamBenh, c35IvPhamChanna, c35VPhamTuBo],
    },
    {
      slug: '35-tuong-ung-sau-xu-nam-muoi-kinh-thu-ba',
      title: '35. Tương Ưng Sáu Xứ – Năm Mươi Kinh Thứ Ba',
      chapters: [c35IPhamAnOnKhoiCacKhoAch, c35IiPhamTheGioiDucCongDuc, c35IiiPhamGiaChu, c35IvPhamDevadaha, c35VMoiVaCu],
    },
    {
      slug: '35-tuong-ung-sau-xu-nam-muoi-kinh-thu-tu',
      title: '35. Tương Ưng Sáu Xứ – Năm Mươi Kinh Thứ Tư',
      chapters: [c35IPhamDuyetHyTieuTan, c35IiPhamSauMuoiLuocThuyet, c35IiiPhamBien, c35IvPhamRanDoc],
    },
    {
      slug: '36-tuong-ung-tho',
      title: '36. Tương Ưng Thọ',
      chapters: [c36PhanMotPhamCoKe, c36PhanHaiPhamSongMotMinh, c36PhanBaPhamMotTramLeTamPhapMon],
    },
    {
      slug: '37-tuong-ung-nu-nhan',
      title: '37. Tương Ưng Nữ Nhân',
      chapters: [c37PhanMotPhamTrungLuoc, c37PhanHaiPhamTrungLuoc, c37PhanBaPhamCacSucManh],
    },
    {
      slug: '38-tuong-ung-jambukhadaka',
      title: '38. Tương Ưng Jambukhàdaka',
      chapters: [c38TuongUngJambukhadaka],
    },
    {
      slug: '39-tuong-ung-samandaka',
      title: '39. Tương Ưng Sàmandaka',
      chapters: [c39TuongUngSamandaka],
    },
    {
      slug: '40-tuong-ung-moggalana',
      title: '40. Tương Ưng Moggalàna',
      chapters: [c40TuongUngMoggalana],
    },
    {
      slug: '41-tuong-ung-tam',
      title: '41. Tương Ưng Tâm',
      chapters: [c41TuongUngTam],
    },
    {
      slug: '42-tuong-ung-thon-truong',
      title: '42. Tương Ưng Thôn Trưởng',
      chapters: [c42TuongUngThonTruong],
    },
    {
      slug: '43-tuong-ung-vo-vi',
      title: '43. Tương Ưng Vô Vi',
      chapters: [c43PhanMotPhamMot, c43PhanHaiPhamHai],
    },
    {
      slug: '44-tuong-ung-khong-thuyet',
      title: '44. Tương Ưng Không Thuyết',
      chapters: [c44TuongUngKhongThuyet],
    },
  ],
)
