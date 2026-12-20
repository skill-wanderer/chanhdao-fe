import type { Module } from '~/types/course'

import bai1 from './bai-1-7-cau-hoi-ve-phap-mon-tinh-do'

const moduleData: Module = {
  id: 'module-7-cau-hoi-ve-phap-mon-tinh-do-noi-dung',
  slug: 'noi-dung',
  title: 'Nội dung',
  order: 1,
  lessons: [
    bai1,
  ],
}

export default moduleData
