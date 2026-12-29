import { createReadingBook } from '../reading-book'
import moDau from './bai-giang/mo-dau'
import phanA from './bai-giang/phan-a'
import phanB from './bai-giang/phan-b'
import phanC from './bai-giang/phan-c'
import phanD from './bai-giang/phan-d'
import phanE from './bai-giang/phan-e'
import phanF from './bai-giang/phan-f'
import phanG from './bai-giang/phan-g'
import phanH from './bai-giang/phan-h'
import phanI from './bai-giang/phan-i'
import phanJ from './bai-giang/phan-j'
import phuLuc from './bai-giang/phu-luc'

export default createReadingBook(
  {
    slug: 'tinh-tong-nhap-mon',
    title: 'Tịnh Tông Nhập Môn',
    excerpt: 'Bài giảng nhập môn pháp môn Tịnh Độ của pháp sư Tịnh Không tại Dallas năm 1996; Ngô Chân Độ ghi chép.',
    description: 'Tịnh Tông Nhập Môn: lão pháp sư Tịnh Không giảng tại Dallas năm 1996 về lý do tu pháp môn Tịnh Độ, tam phước, chướng ngại của người tu và những điểm quan trọng của hành môn. Ngô Chân Độ ghi chép, một nhóm Diệu Âm cư sĩ chuyển ngữ.',
    thumbnail: '/images/courses/tinh-tong-nhap-mon.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'bai-giang',
      title: 'Bài giảng',
      chapters: [moDau, phanA, phanB, phanC, phanD, phanE, phanF, phanG, phanH, phanI, phanJ, phuLuc],
    },
  ],
)
