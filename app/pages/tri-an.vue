<script setup lang="ts">
import type { LibraryIndex } from '~/types/library'
import { libraryPeople } from '~/data/library-people'
import { libraryAuthorPath, libraryIndexDataUrl } from '~/types/library'
import { libraryAuthorRoles, libraryPersonKind, libraryShelfAuthors } from '~/utils/library-shelf'

type Tool = {
  name: string
  /** What it does for this site. */
  role: string
  href: string
}

type WayToHelp = {
  title: string
  description: string
  icon: string
  label: string
  to?: string
  href?: string
}

useSeo({
  title: 'Tri ân | Những người góp phần làm nên Chánh Đạo',
  description: 'Lời tri ân của Chánh Đạo đến các tác giả, dịch giả kinh sách, tác giả giọng đọc AI VieNeu-TTS và cộng đồng mã nguồn mở, cùng những cách để bạn góp một tay.',
  url: '/tri-an',
  keywords: [
    'tri ân Chánh Đạo',
    'đóng góp cho Chánh Đạo',
    'VieNeu-TTS',
    'giọng đọc AI tiếng Việt',
    'sách nói Phật giáo',
  ],
  about: [
    'lời tri ân',
    'giọng đọc AI VieNeu-TTS',
    'mã nguồn mở',
    'đóng góp cho dự án',
  ],
  audience: 'Người đọc, người nghe và cộng tác viên của Chánh Đạo',
})

/** Everyone credited in the Thư viện. Only names and roles are kept, so that the page does not carry every book. */
const { data: people } = await useFetch(libraryIndexDataUrl(), {
  key: 'library-people',
  transform: ({ books }: LibraryIndex) => libraryShelfAuthors(books).map(({ slug, name }) => ({
    slug,
    name,
    kind: libraryPersonKind(libraryAuthorRoles(books, slug)),
  })),
})

/** The year someone was born, from "1918 – 1973" or "Sinh năm 1924". Without one they come after the others. */
function birthYear(slug: string): number {
  return Number(/\d{3,4}/.exec(libraryPeople[slug]?.years ?? '')?.[0] ?? Infinity)
}

const peopleGroups = computed(() => ([
  { kind: 'teacher', title: 'Người giảng, người viết' },
  { kind: 'translator', title: 'Người dịch' },
  { kind: 'editor', title: 'Người hội tập, biên soạn, ghi chép, giảo chánh' },
] as const).map(({ kind, title }) => ({
  kind,
  title,
  // By birth, then those with the most books: the order of libraryShelfAuthors.
  people: (people.value ?? [])
    .filter(person => person.kind === kind)
    .map(person => ({ ...person, years: libraryPeople[person.slug]?.years, born: birthYear(person.slug) }))
    .sort((a, b) => (a.born === b.born ? 0 : a.born - b.born)),
})).filter(group => group.people.length))

const voiceLinks = [
  { label: 'Mã nguồn trên GitHub', icon: 'mdi:github', href: 'https://github.com/pnnbao97/VieNeu-TTS' },
  { label: 'Mô hình trên Hugging Face', icon: 'mdi:open-in-new', href: 'https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo' },
  { label: 'Ủng hộ tác giả', icon: 'mdi:heart-outline', href: 'https://github.com/sponsors/pnnbao97' },
]

/** Sites that typed and shared digital texts, as the source files of the books name them. */
const textSources = [
  { label: 'BuddhaSasana – Bình Anson', href: 'https://budsas.net/' },
  { label: 'Thư Viện Hoa Sen', href: 'https://thuvienhoasen.org/' },
  { label: 'Quỹ Giáo dục Phật Đà (Buddha Educational Foundation)', href: 'https://www.budaedu.org/' },
  { label: 'Trang Nhà Quảng Đức', href: 'https://quangduc.com/' },
  { label: 'Hoa Vô Ưu', href: 'https://hoavouu.com/' },
  { label: 'Tịnh Độ', href: 'https://tinhdo.net/' },
  { label: 'BuddhaNet', href: 'https://www.buddhanet.net/' },
]

/** Only what the site really uses. */
const tools: Tool[] = [
  { name: 'MOSS-Audio-Tokenizer', role: 'Bộ mã hóa âm thanh mà VieNeu-TTS sử dụng', href: 'https://huggingface.co/OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano' },
  { name: 'Nuxt', role: 'Nền tảng dựng trang web', href: 'https://nuxt.com' },
  { name: 'Vue', role: 'Giao diện và các trang đọc sách', href: 'https://vuejs.org' },
  { name: 'Tailwind CSS', role: 'Trình bày và màu sắc', href: 'https://tailwindcss.com' },
  { name: 'Material Design Icons', role: 'Các biểu tượng trên trang', href: 'https://pictogrammers.com/library/mdi/' },
  { name: 'Lora', role: 'Kiểu chữ có chân của tựa đề và trang sách', href: 'https://fonts.google.com/specimen/Lora' },
]

const waysToHelp: WayToHelp[] = [
  {
    title: 'Báo chỗ sai',
    description: 'Một chữ gõ nhầm, một câu đọc sai trong sách nói: xin cho chúng tôi biết tên sách và tên chương.',
    icon: 'mdi:message-alert-outline',
    label: 'Gửi góp ý',
    to: '/feedback',
  },
  {
    title: 'Cùng làm nội dung',
    description: 'Bạn muốn giới thiệu kinh sách, hiệu đính bản văn hoặc đồng hành cùng dự án.',
    icon: 'mdi:book-edit-outline',
    label: 'Liên hệ',
    to: '/lien-he',
  },
  {
    title: 'Góp mã nguồn',
    description: 'Mã nguồn của Chánh Đạo được mở. Bạn có thể báo lỗi, đề xuất hoặc gửi pull request.',
    icon: 'mdi:source-pull',
    label: 'Xem trên GitHub',
    href: 'https://github.com/skill-wanderer/chanhdao-fe',
  },
]
</script>

<template>
  <div>
    <TheHero
      title="Tri ân"
      subtitle="Những người góp phần làm nên Chánh Đạo"
      description="Chánh Đạo có được là nhờ công lao của rất nhiều người. Trang này ghi lại lòng biết ơn của chúng tôi."
    />

    <!-- The teachers, authors and translators of the books -->
    <section class="section section-narrow pt-0" aria-labelledby="kinh-sach">
      <div class="glass-card p-8 md:p-10">
        <div class="flex items-start gap-4">
          <Icon name="mdi:book-open-page-variant-outline" class="mt-1 shrink-0 text-3xl text-brand-primary" aria-hidden="true" />
          <div class="space-y-4">
            <h2 id="kinh-sach" class="scroll-mt-28 pb-1 font-serif text-2xl font-bold gradient-text md:text-3xl">
              Người giảng, người viết, người dịch
            </h2>
            <p class="leading-relaxed text-text-secondary">
              Kinh sách trong Thư viện là công lao của các bậc tôn túc, tác giả và dịch giả đã giảng giải, biên soạn
              và phiên dịch để giáo pháp đến được với người Việt. Chúng tôi xin thành kính tri ân.
            </p>
            <p class="leading-relaxed text-text-secondary">
              Mỗi tên dưới đây dẫn đến một trang riêng, với đôi nét giới thiệu có ghi nguồn và các kinh sách của
              vị ấy trong Thư viện. Nhiều dịch giả chúng tôi mới chỉ biết qua bản dịch, rất mong được bạn bổ sung.
            </p>
            <NuxtLink to="/thu-vien" class="inline-flex min-h-9 items-center gap-2 font-semibold text-brand-accent underline underline-offset-4">
              Vào Thư viện <Icon name="mdi:arrow-right" class="shrink-0" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
        <div v-for="group in peopleGroups" :key="group.kind" class="mt-8 border-t border-brand-primary/20 pt-6">
          <h3 class="mb-2 font-serif text-lg font-bold">
            {{ group.title }}
          </h3>
          <ul class="grid gap-x-6 sm:grid-cols-2">
            <li v-for="person in group.people" :key="person.slug">
              <NuxtLink :to="libraryAuthorPath(person.slug)" class="group block py-2 leading-snug">
                <span class="mr-2 inline-block font-semibold text-brand-accent underline decoration-brand-primary/40 underline-offset-4 group-hover:decoration-current">{{ person.name }}</span>
                <span v-if="person.years" class="inline-block text-sm text-text-muted">{{ person.years }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="mt-8 border-t border-brand-primary/20 pt-6">
          <h3 class="mb-2 font-serif text-lg font-bold">
            Người gìn giữ bản điện tử
          </h3>
          <p class="leading-relaxed text-text-secondary">
            Nhiều kinh sách đến được với Thư viện nhờ những người đã đánh máy, đóng tệp và chia sẻ miễn phí.
            Tệp nguồn của các bộ kinh Nikāya có ghi tên trang BuddhaSasana của Bình Anson, LotusMedia và
            Thư Viện Hoa Sen. Chúng tôi xin chân thành tri ân.
          </p>
          <p class="mt-3 leading-relaxed text-text-secondary">
            Kinh sách của Hòa thượng Thích Trí Tịnh được lấy từ Trí Tịnh Toàn Tập và một số bản in riêng. Bộ Toàn Tập
            do Ban Biên tập (Trưởng ban: Thượng tọa Thích Hoằng Tri) và Ban Thực hiện (Trưởng ban: Đại đức Thích Pháp
            Đăng) cùng chư Tăng, Phật tử thực hiện, Ban Văn hóa chùa Hoằng Pháp trình bày, các Nhà xuất bản Hồng Đức,
            Tôn Giáo, Thời Đại ấn hành, liên kết với chùa Hoằng Pháp và chùa Vạn Đức. Riêng bản Tam Kinh Tịnh Độ được
            chép lại từ ấn bản kính tặng của Quỹ Giáo dục Phật Đà (Đài Loan). Xin thành kính tri ân.
          </p>
          <p class="mt-3 leading-relaxed text-text-secondary">
            Các sách của Hòa thượng Thích Thiền Tâm và những sách thêm cùng đợt phần lớn do đạo hữu Nam Thiên chuyển
            thành sách điện tử, một số có các đạo hữu Nguyễn Ngọc Thảo, Đinh Diệu Hương Thủy và Huỳnh Văn Đông; đạo hữu
            Huệ Toàn đánh máy Tịnh Độ Thập Nghi Luận và Niệm Phật Thập Yếu. Bản văn còn nhờ các ấn bản của Phật Học Viện
            Quốc Tế, Tịnh Liên Đồ Thư Quán, Cực Lạc Liên Hữu, Nhóm Hoa Lư và các Nhà xuất bản Tôn Giáo, Tổng hợp Thành
            phố Hồ Chí Minh; một số tệp ghi nguồn từ hai trang Hoa Khai Kiến Phật và Tàng Thư Phật Học. Xin thành kính
            tri ân.
          </p>
          <ul class="mt-2 flex flex-wrap gap-x-6 gap-y-1">
            <li v-for="source in textSources" :key="source.href">
              <a :href="source.href" target="_blank" rel="noopener" class="inline-flex min-h-9 items-center gap-2 font-semibold text-brand-accent underline underline-offset-4">
                <Icon name="mdi:open-in-new" class="shrink-0" aria-hidden="true" />
                {{ source.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- The voice of the audiobooks. "Giọng đọc AI: VieNeu-TTS" elsewhere on the site leads here. -->
    <section class="section section-narrow pt-0" aria-labelledby="giong-doc">
      <div class="rounded-card border border-brand-primary/30 bg-gradient-to-br from-[#FFFDF5] via-[#FDF7E6] to-[#F8EBC8] p-8 shadow-brand md:p-10">
        <div class="flex items-start gap-4">
          <Icon name="mdi:headphones" class="mt-1 shrink-0 text-3xl text-brand-primary" aria-hidden="true" />
          <div class="min-w-0 space-y-4">
            <h2 id="giong-doc" class="scroll-mt-28 pb-1 font-serif text-2xl font-bold gradient-text md:text-3xl">
              Giọng đọc của sách nói: VieNeu-TTS
            </h2>
            <p class="leading-relaxed text-text-secondary">
              Sách nói trên Chánh Đạo được đọc bằng <strong class="text-text-primary">VieNeu-TTS</strong>, công cụ chuyển
              văn bản tiếng Việt thành giọng nói do <strong class="text-text-primary">Phạm Nguyễn Ngọc Bảo</strong> phát triển
              và chia sẻ dưới dạng mã nguồn mở, theo giấy phép Apache 2.0.
            </p>
            <p class="leading-relaxed text-text-secondary">
              Nhờ đó, một dự án phi lợi nhuận như Chánh Đạo có thể mang kinh sách đến với những người muốn nghe.
              Chúng tôi xin chân thành tri ân tác giả.
            </p>
            <p class="leading-relaxed text-text-secondary">
              Giọng “Thiền Tâm Đức” là giọng AI có sẵn trong công cụ này, không phải bản thu âm của một vị thầy.
              Giọng AI đôi khi đọc chưa đúng một tên riêng hay một câu chú, xin bạn lấy bản chữ làm chuẩn.
            </p>
            <ul class="flex flex-wrap gap-x-6 gap-y-3">
              <li v-for="link in voiceLinks" :key="link.href">
                <a :href="link.href" target="_blank" rel="noopener" class="inline-flex min-h-9 items-center gap-2 font-semibold text-brand-accent underline underline-offset-4">
                  <Icon :name="link.icon" class="shrink-0" aria-hidden="true" />
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Open source -->
    <section class="section section-narrow pt-0" aria-labelledby="ma-nguon-mo">
      <h2 id="ma-nguon-mo" class="mb-2 scroll-mt-28 pb-1 text-center font-serif text-3xl font-bold gradient-text md:text-4xl">
        Cộng đồng mã nguồn mở
      </h2>
      <p class="mx-auto mb-6 max-w-2xl text-center leading-relaxed text-text-secondary">
        Trang web này được dựng trên những công trình mà nhiều người đã làm ra và chia sẻ miễn phí.
      </p>
      <ul class="grid gap-4 sm:grid-cols-2">
        <li v-for="tool in tools" :key="tool.name">
          <a
            :href="tool.href"
            target="_blank"
            rel="noopener"
            class="block h-full rounded-2xl border border-brand-primary/20 bg-white/50 px-5 py-4 transition-colors duration-300 hover:border-brand-primary/45"
          >
            <span class="block font-semibold text-text-primary">{{ tool.name }}</span>
            <span class="mt-1 block text-sm text-text-muted">{{ tool.role }}</span>
          </a>
        </li>
      </ul>
    </section>

    <!-- How to contribute -->
    <section class="section section-narrow pt-0" aria-labelledby="dong-gop">
      <h2 id="dong-gop" class="mb-2 scroll-mt-28 pb-1 text-center font-serif text-3xl font-bold gradient-text md:text-4xl">
        Bạn cũng có thể góp một tay
      </h2>
      <p class="mx-auto mb-6 max-w-2xl text-center leading-relaxed text-text-secondary">
        Mỗi đóng góp, dù nhỏ, đều giúp người sau đọc và nghe được tốt hơn.
      </p>
      <ul class="grid gap-6 md:grid-cols-3">
        <li v-for="way in waysToHelp" :key="way.title" class="glass-card flex flex-col p-6">
          <Icon :name="way.icon" class="mb-3 text-3xl text-brand-primary" aria-hidden="true" />
          <h3 class="mb-2 font-serif text-lg font-bold">
            {{ way.title }}
          </h3>
          <p class="mb-4 text-sm leading-relaxed text-text-secondary">
            {{ way.description }}
          </p>
          <NuxtLink
            :to="way.to ?? way.href"
            :target="way.href ? '_blank' : undefined"
            class="mt-auto inline-flex min-h-9 items-center gap-1.5 font-semibold text-brand-accent"
          >
            {{ way.label }}
            <Icon :name="way.href ? 'mdi:open-in-new' : 'mdi:arrow-right'" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
