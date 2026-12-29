<script setup lang="ts">
useSeo({
  title: 'Thiện Thư tạm ngưng | Chánh Đạo đang cải tổ',
  description: 'Trợ lý AI Thiện Thư tạm ngưng trong lúc Chánh Đạo cải tổ. Sau này sẽ có cách để bạn dùng AI của chính mình tiếp cận kho tư liệu Phật học rộng lớn trên Chánh Đạo.',
  url: '/thien-thu',
  pageType: 'AboutPage',
  keywords: [
    'Thiện Thư',
    'Chánh Đạo cải tổ',
    'AI học Phật',
    'tra cứu giáo lý Phật giáo',
  ],
  about: [
    'Thiện Thư',
    'cải tổ nền tảng',
    'dùng AI của riêng mình để tiếp cận tư liệu Phật học',
  ],
  audience: 'Người học Phật trên Chánh Đạo',
})

const meanwhile = [
  {
    icon: 'mdi:bookshelf',
    title: 'Thư viện',
    description: 'Đọc trọn bộ kinh sách, và tìm một chữ hay một câu trong cả cuốn.',
    to: '/thu-vien',
  },
  {
    icon: 'mdi:book-open-page-variant-outline',
    title: 'Pháp tập',
    description: 'Học từng bài, hoàn toàn miễn phí.',
    to: '/phap-quyen',
  },
  {
    icon: 'mdi:compass-outline',
    title: 'Pháp Lộ',
    description: 'Đi theo lộ trình được sắp xếp từ cơ bản đến nâng cao.',
    to: '/phap-lo',
  },
  {
    icon: 'mdi:magnify',
    title: 'Tìm kiếm',
    description: 'Tìm pháp tập, kinh sách và pháp lộ theo điều bạn đang quan tâm.',
    to: '/search',
  },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <TheHero
      title="Thiện Thư tạm ngưng"
      subtitle="Chánh Đạo đang cải tổ"
      description="Sau này sẽ có những cách để bạn dùng chính AI của mình tiếp cận kho tư liệu rộng lớn của Chánh Đạo."
      :cta-primary="{ label: 'Vào Thư viện', to: '/thu-vien' }"
      :cta-secondary="{ label: 'Xem pháp tập', to: '/phap-quyen' }"
    />

    <section class="section section-narrow pt-0">
      <div class="glass-card p-6 md:p-8 flex justify-center">
        <div class="w-full max-w-[320px]">
          <NuxtImg
            src="/images/thien-thu-portrait.jpg"
            alt="Thiện Thư chỉ vào trang kinh bên ngọn đèn hoa sen trong thư phòng"
            width="640"
            height="800"
            class="w-full rounded-[28px] border border-brand-primary/20 shadow-[0_18px_60px_rgba(109,76,20,0.18)]"
          />
        </div>
      </div>
    </section>

    <!-- What is changing -->
    <section class="section section-narrow">
      <h2 class="text-3xl md:text-4xl font-bold gradient-text mb-6 text-center">Điều gì đang thay đổi?</h2>

      <div class="glass-card p-8 md:p-12 space-y-6">
        <div class="flex gap-4 items-start">
          <Icon name="mdi:tune-vertical" class="text-brand-primary text-3xl mt-1 shrink-0" />
          <div>
            <h3 class="text-xl font-bold mb-2">Nền tảng đang được cải tổ</h3>
            <p class="text-text-secondary leading-relaxed">
              Chánh Đạo đang trong giai đoạn cải tổ. Trong thời gian này, trợ lý AI Thiện Thư tạm ngưng
              và khung trò chuyện được gỡ khỏi trang.
            </p>
          </div>
        </div>

        <div class="flex gap-4 items-start">
          <Icon name="mdi:robot-outline" class="text-brand-primary text-3xl mt-1 shrink-0" />
          <div>
            <h3 class="text-xl font-bold mb-2">Hướng đi mới: dùng AI của chính bạn</h3>
            <p class="text-text-secondary leading-relaxed">
              Sau này, Chánh Đạo sẽ mở ra những cách để bạn dùng trợ lý AI mà mình đang tin dùng để tiếp cận
              kho tư liệu rộng lớn của Chánh Đạo: kinh sách, pháp tập và lời giảng.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- In the meantime -->
    <section class="section section-narrow pt-0">
      <h2 class="text-3xl md:text-4xl font-bold gradient-text mb-6 text-center">Trong lúc chờ đợi</h2>

      <div class="grid md:grid-cols-2 gap-6">
        <NuxtLink
          v-for="item in meanwhile"
          :key="item.to"
          :to="item.to"
          class="glass-card p-6 block"
          style="text-decoration: none; color: inherit;"
        >
          <Icon :name="item.icon" class="text-brand-primary text-2xl mb-3" />
          <h3 class="text-lg font-bold mb-2">{{ item.title }}</h3>
          <p class="text-text-secondary text-sm leading-relaxed">{{ item.description }}</p>
        </NuxtLink>
      </div>

      <p class="text-center text-text-secondary leading-relaxed mt-8">
        Bạn mong được dùng AI của mình với Chánh Đạo theo cách nào?
        <NuxtLink to="/feedback" class="font-semibold text-brand-accent underline">Gửi góp ý cho chúng tôi</NuxtLink>.
      </p>
    </section>
  </div>
</template>
