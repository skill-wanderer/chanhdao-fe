import { createReadingBook } from '../reading-book'
import c1Bai1 from './chuong-1/c1-bai-1'
import c1Bai2Muc1 from './chuong-1/c1-bai-2-muc-1'
import c1Bai2Muc2 from './chuong-1/c1-bai-2-muc-2'
import c1Bai2Muc3 from './chuong-1/c1-bai-2-muc-3'
import c1Bai2Muc4 from './chuong-1/c1-bai-2-muc-4'
import c1Bai2Muc5 from './chuong-1/c1-bai-2-muc-5'
import c1Bai3 from './chuong-1/c1-bai-3'
import c1Bai4 from './chuong-1/c1-bai-4'
import c1Bai5 from './chuong-1/c1-bai-5'
import c1Bai6 from './chuong-1/c1-bai-6'
import c1Bai7 from './chuong-1/c1-bai-7'
import c1Bai8 from './chuong-1/c1-bai-8'
import c2Bai1 from './chuong-2/c2-bai-1'
import c2Bai2 from './chuong-2/c2-bai-2'
import c2Bai3 from './chuong-2/c2-bai-3'
import c2Bai4 from './chuong-2/c2-bai-4'
import c2Bai5 from './chuong-2/c2-bai-5'
import c2Bai6 from './chuong-2/c2-bai-6'
import c2Bai7 from './chuong-2/c2-bai-7'
import c2Bai8 from './chuong-2/c2-bai-8'
import c2Bai9 from './chuong-2/c2-bai-9'
import c2Bai10 from './chuong-2/c2-bai-10'

export default createReadingBook(
  {
    slug: 'tinh-khong-phap-su-gia-ngon-luc',
    title: 'Tịnh Không Pháp Sư Gia Ngôn Lục',
    excerpt: 'Những lời khai thị của pháp sư Tịnh Không về pháp môn Tịnh Độ, sắp xếp theo đề mục thành hai chương; Vọng Tây Cư Sĩ dịch.',
    description: 'Tịnh Không Pháp Sư Gia Ngôn Lục: lời giảng của pháp sư Tịnh Không qua các buổi học, sắp xếp theo đề mục thành hai chương, từ tán thán Tịnh Độ, phương pháp tu trì, đối trị phiền não đến tin sâu nhân quả và hiểu rõ giáo dục của Phật Đà. Vọng Tây Cư Sĩ dịch.',
    thumbnail: '/images/courses/tinh-khong-phap-su-gia-ngon-luc.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['tinh-do', 'niem-phat', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'chuong-1',
      title: 'Chương 1',
      chapters: [c1Bai1, c1Bai2Muc1, c1Bai2Muc2, c1Bai2Muc3, c1Bai2Muc4, c1Bai2Muc5, c1Bai3, c1Bai4, c1Bai5, c1Bai6, c1Bai7, c1Bai8],
    },
    {
      slug: 'chuong-2',
      title: 'Chương 2',
      chapters: [c2Bai1, c2Bai2, c2Bai3, c2Bai4, c2Bai5, c2Bai6, c2Bai7, c2Bai8, c2Bai9, c2Bai10],
    },
  ],
)
