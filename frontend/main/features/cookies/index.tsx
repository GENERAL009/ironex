'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/lib/LanguageContext';

const content = {
  EN: {
    badge: 'Legal',
    title: 'Cookie Policy',
    date: 'Effective date: January 1, 2025',
    sections: [
      {
        title: 'What Are Cookies?',
        body: `Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to website owners. Cookies do not give us access to your device or any information beyond what you choose to share with us.`,
      },
      {
        title: '1. Cookies We Use',
        body: `We use the following categories of cookies on ironex.uz:\n\nStrictly Necessary Cookies\nThese cookies are essential for the website to function properly. They enable core features such as page navigation and access to secure areas. The website cannot function correctly without these cookies.\n\nPerformance & Analytics Cookies\nThese cookies collect anonymous information about how visitors use our website — such as which pages are visited most often and any error messages encountered. This data helps us improve the website's performance. All information collected is aggregated and anonymous.\n\nPreference Cookies\nThese cookies allow the website to remember choices you make (such as your preferred language) and provide enhanced, more personalized features.`,
      },
      {
        title: '2. Third-Party Cookies',
        body: `We may use third-party services such as Google Analytics that set their own cookies to help us understand how visitors interact with our website. These third parties have their own privacy policies and we recommend reviewing them. We do not control the cookies set by third parties.`,
      },
      {
        title: '3. Cookie Duration',
        body: `Cookies on our website fall into two categories based on duration:\n\n• Session cookies: Temporary cookies that are erased when you close your browser. They are used to maintain your session while you browse.\n\n• Persistent cookies: These remain on your device for a set period or until you delete them manually. They are used to remember your preferences on return visits.`,
      },
      {
        title: '4. Managing Cookies',
        body: `You can control and manage cookies through your browser settings. Most browsers allow you to:\n\n• View cookies currently stored on your device.\n• Block all or specific cookies.\n• Delete cookies when you close your browser.\n\nPlease note that disabling cookies may affect the functionality of our website.\n\n• Google Chrome: Settings → Privacy and Security → Cookies\n• Mozilla Firefox: Settings → Privacy & Security\n• Safari: Preferences → Privacy\n• Microsoft Edge: Settings → Privacy, Search and Services`,
      },
      {
        title: '5. Consent',
        body: `By continuing to use our website, you consent to our use of cookies as described in this policy. If you do not agree to our use of cookies, you can adjust your browser settings as described above or refrain from using our website.`,
      },
      {
        title: '6. Updates to This Policy',
        body: `We may update this Cookie Policy periodically to reflect changes in technology, legislation, or our business practices. Any changes will be posted on this page with an updated effective date.`,
      },
      {
        title: '7. Contact Us',
        body: `If you have any questions about our use of cookies, please contact us:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nAddress: Tashkent, Uzbekistan`,
      },
    ],
  },
  RU: {
    badge: 'Правовая информация',
    title: 'Политика использования файлов cookie',
    date: 'Дата вступления в силу: 1 января 2025 года',
    sections: [
      {
        title: 'Что такое файлы cookie?',
        body: `Файлы cookie — это небольшие текстовые файлы, которые размещаются на вашем устройстве при посещении веб-сайта. Они широко используются для обеспечения эффективной работы сайтов и предоставления информации их владельцам. Файлы cookie не дают нам доступа к вашему устройству или какой-либо информации, помимо той, которой вы решаете с нами поделиться.`,
      },
      {
        title: '1. Используемые файлы cookie',
        body: `На сайте ironex.uz мы используем следующие категории файлов cookie:\n\nСтрого необходимые файлы cookie\nЭти файлы cookie необходимы для корректной работы сайта. Они обеспечивают базовые функции, такие как навигация по страницам и доступ к защищённым разделам. Без этих файлов cookie сайт не может функционировать должным образом.\n\nФайлы cookie производительности и аналитики\nЭти файлы cookie собирают анонимную информацию о том, как посетители используют наш сайт — например, какие страницы посещаются чаще всего и какие сообщения об ошибках возникают. Эти данные помогают нам улучшать работу сайта. Вся собранная информация является агрегированной и анонимной.\n\nФайлы cookie предпочтений\nЭти файлы cookie позволяют сайту запоминать ваши настройки (например, предпочтительный язык) и обеспечивать более персонализированные функции.`,
      },
      {
        title: '2. Сторонние файлы cookie',
        body: `Мы можем использовать сторонние сервисы, такие как Google Analytics, которые устанавливают собственные файлы cookie, помогающие нам понять, как посетители взаимодействуют с нашим сайтом. Эти третьи стороны имеют собственные политики конфиденциальности, с которыми мы рекомендуем ознакомиться. Мы не контролируем файлы cookie, устанавливаемые третьими сторонами.`,
      },
      {
        title: '3. Срок действия файлов cookie',
        body: `Файлы cookie на нашем сайте делятся на две категории по сроку действия:\n\n• Сессионные файлы cookie: Временные файлы cookie, которые удаляются при закрытии браузера. Они используются для поддержания сеанса во время просмотра.\n\n• Постоянные файлы cookie: Они остаются на вашем устройстве в течение установленного периода или до тех пор, пока вы не удалите их вручную. Они используются для запоминания ваших предпочтений при повторных посещениях.`,
      },
      {
        title: '4. Управление файлами cookie',
        body: `Вы можете управлять файлами cookie через настройки браузера. Большинство браузеров позволяют:\n\n• Просматривать файлы cookie, хранящиеся на вашем устройстве.\n• Блокировать все или определённые файлы cookie.\n• Удалять файлы cookie при закрытии браузера.\n\nОбратите внимание, что отключение файлов cookie может повлиять на функциональность нашего сайта.\n\n• Google Chrome: Настройки → Конфиденциальность и безопасность → Файлы cookie\n• Mozilla Firefox: Настройки → Приватность и защита\n• Safari: Настройки → Конфиденциальность\n• Microsoft Edge: Настройки → Конфиденциальность, поиск и службы`,
      },
      {
        title: '5. Согласие',
        body: `Продолжая использовать наш сайт, вы соглашаетесь на использование файлов cookie, как описано в настоящей политике. Если вы не согласны с использованием файлов cookie, вы можете изменить настройки браузера, как описано выше, или воздержаться от использования нашего сайта.`,
      },
      {
        title: '6. Изменения политики',
        body: `Мы можем периодически обновлять настоящую Политику использования файлов cookie в соответствии с изменениями в технологиях, законодательстве или нашей деловой практике. Все изменения будут опубликованы на этой странице с обновлённой датой вступления в силу.`,
      },
      {
        title: '7. Контакты',
        body: `Если у вас есть вопросы об использовании нами файлов cookie, свяжитесь с нами:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nАдрес: Ташкент, Узбекистан`,
      },
    ],
  },
  UZ: {
    badge: 'Huquqiy ma\'lumot',
    title: 'Cookie fayllar siyosati',
    date: 'Kuchga kirish sanasi: 1-yanvar, 2025-yil',
    sections: [
      {
        title: 'Cookie fayllar nima?',
        body: `Cookie fayllar — veb-saytga tashrif buyurganingizda qurilmangizga joylashtiriladigan kichik matn fayllari. Ular saytlarning samarali ishlashini ta'minlash va sayt egallariga ma'lumot taqdim etish uchun keng qo'llaniladi. Cookie fayllar bizga qurilmangizga yoki siz biz bilan bo'lishishni tanlagan ma'lumotlardan tashqariga kirishni ta'minlamaydi.`,
      },
      {
        title: '1. Biz foydalanadigan cookie fayllar',
        body: `Biz ironex.uz saytida quyidagi cookie fayl kategoriyalaridan foydalanamiz:\n\nMutlaq zarur cookie fayllar\nUshbu cookie fayllar saytning to'g'ri ishlashi uchun zarur. Ular sahifalar bo'ylab navigatsiya va himoyalangan bo'limlarga kirish kabi asosiy funksiyalarni ta'minlaydi. Ushbu cookie faylarsiz sayt to'g'ri ishlay olmaydi.\n\nIshlash va analitika cookie fayllari\nUshbu cookie fayllar tashrif buyuruvchilarning saytdan qanday foydalanishi haqida anonim ma'lumotlarni yig'adi — masalan, qaysi sahifalar ko'proq tashrif buyuriladi va qanday xato xabarlari kelib chiqadi. Bu ma'lumotlar sayt ishlashini yaxshilashga yordam beradi. Yig'ilgan barcha ma'lumotlar umumlashtirilgan va anonimlashtirilgan.\n\nAfzallik cookie fayllari\nUshbu cookie fayllar saytga sizning tanlovlaringizni (masalan, afzal ko'rgan tilni) eslab qolish va yaxshilangan, shaxsiylashtirилган funksiyalarni taqdim etish imkonini beradi.`,
      },
      {
        title: '2. Uchinchi tomon cookie fayllari',
        body: `Biz Google Analytics kabi uchinchi tomon xizmatlaridan foydalanishimiz mumkin, ular tashrif buyuruvchilarning saytimiz bilan qanday munosabatda bo'lishini tushunishimizga yordam berish uchun o'zlarining cookie fayllarini o'rnatadi. Bu uchinchi tomonlarning o'z maxfiylik siyosatlari mavjud bo'lib, biz ularni ko'rib chiqishni tavsiya qilamiz. Biz uchinchi tomonlar tomonidan o'rnatiladigan cookie fayllarni nazorat qilmaymiz.`,
      },
      {
        title: '3. Cookie fayllarning amal qilish muddati',
        body: `Saytimizda cookie fayllar amal qilish muddatiga qarab ikki kategoriyaga bo'linadi:\n\n• Seans cookie fayllari: Brauzeringizni yopganingizda o'chiriladigan vaqtinchalik cookie fayllar. Ular ko'rish jarayonida seansni saqlash uchun ishlatiladi.\n\n• Doimiy cookie fayllar: Ular belgilangan muddat davomida yoki siz ularni qo'lda o'chirmaguncha qurilmangizda qoladi. Ular qayta tashrif buyurganingizda afzalliklaringizni eslab qolish uchun ishlatiladi.`,
      },
      {
        title: '4. Cookie fayllarni boshqarish',
        body: `Cookie fayllarni brauzer sozlamalari orqali boshqarishingiz mumkin. Ko'pchilik brauzerlar quyidagi imkoniyatlarni taqdim etadi:\n\n• Qurilmangizda saqlangan cookie fayllarni ko'rish.\n• Barcha yoki muayyan cookie fayllarni bloklash.\n• Brauzeringizni yopganingizda cookie fayllarni o'chirish.\n\nCookie fayllarni o'chirish saytimiz funksionalligiga ta'sir qilishi mumkinligini unutmang.\n\n• Google Chrome: Sozlamalar → Maxfiylik va xavfsizlik → Cookie fayllar\n• Mozilla Firefox: Sozlamalar → Maxfiylik va himoya\n• Safari: Sozlamalar → Maxfiylik\n• Microsoft Edge: Sozlamalar → Maxfiylik, qidiruv va xizmatlar`,
      },
      {
        title: '5. Rozilik',
        body: `Saytimizdan foydalanishni davom ettirar ekansiz, ushbu siyosatda tavsiflangandek cookie fayllardan foydalanishimizga rozilik bildirasiz. Agar cookie fayllardan foydalanishimizga rozi bo'lmasangiz, yuqorida tavsiflangan brauzer sozlamalarini o'zgartirishingiz yoki saytimizdan foydalanishdan voz kechishingiz mumkin.`,
      },
      {
        title: '6. Siyosatdagi o\'zgarishlar',
        body: `Biz ushbu Cookie fayllari siyosatini texnologiya, qonunchilik yoki biznes amaliyotimizdagi o'zgarishlarni aks ettirish uchun vaqti-vaqti bilan yangilab turishimiz mumkin. Har qanday o'zgarishlar yangilangan kuchga kirish sanasi bilan ushbu sahifada e'lon qilinadi.`,
      },
      {
        title: '7. Aloqa',
        body: `Cookie fayllardan foydalanishimiz bo'yicha savollaringiz bo'lsa, biz bilan bog'laning:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nManzil: Toshkent, O'zbekiston`,
      },
    ],
  },
};

export function CookiesFeature() {
  const { language } = useLanguage();
  const lang = content[language] ?? content.EN;

  return (
    <div className="relative pt-20 min-h-screen bg-black">
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ backgroundColor: 'rgba(250, 204, 21, 0.07)' }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-block mb-4 px-5 py-2 border border-yellow-400/50 rounded-full text-yellow-400 text-sm">
              {lang.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl text-white mb-4">{lang.title}</h1>
            <p className="text-gray-400">{lang.date}</p>
          </motion.div>

          <div className="space-y-10">
            {lang.sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-white/10 pb-10 last:border-0"
              >
                <h2 className="text-xl text-white mb-4">{section.title}</h2>
                <p className="text-gray-400 leading-relaxed whitespace-pre-line">{section.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
