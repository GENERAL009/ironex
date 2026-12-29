'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/lib/LanguageContext';

const content = {
  EN: {
    badge: 'Legal',
    title: 'Privacy Policy',
    date: 'Effective date: January 1, 2025',
    sections: [
      {
        title: 'Introduction',
        body: `IRONEX ("we", "our", "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard the information you provide when visiting our website ironex.uz or contacting us for our metal processing services.`,
      },
      {
        title: '1. Information We Collect',
        body: `We may collect the following types of information:\n\n• Contact information: name, email address, phone number, and company name when you submit an inquiry or application form.\n• Usage data: IP address, browser type, pages visited, and time spent on our website, collected automatically through analytics tools.\n• Communication data: messages and files you send us through contact forms or email.\n\nWe do not collect sensitive personal data such as payment card details, national identification numbers, or health information.`,
      },
      {
        title: '2. How We Use Your Information',
        body: `We use the information we collect to:\n\n• Respond to your inquiries and provide quotes for our metal processing services.\n• Process job applications submitted through our careers page.\n• Improve our website experience and service quality.\n• Send relevant updates about our services, only if you have consented.\n• Comply with legal obligations applicable in the Republic of Uzbekistan.`,
      },
      {
        title: '3. Data Sharing',
        body: `We do not sell, rent, or trade your personal information to third parties. We may share your information only in the following circumstances:\n\n• With trusted service providers who assist in operating our website or conducting our business, under strict confidentiality agreements.\n• When required by law, court order, or governmental authority in Uzbekistan.\n• In the event of a business merger or acquisition, where your data may be transferred to the successor entity.`,
      },
      {
        title: '4. Data Retention',
        body: `We retain your personal information only as long as necessary to fulfill the purposes described in this policy, or as required by applicable law. Inquiry and contact form data is typically retained for up to 2 years. Job application data is retained for 6 months unless you are hired.`,
      },
      {
        title: '5. Data Security',
        body: `We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, loss, or disclosure. Our website uses HTTPS encryption. Access to personal data is restricted to authorized personnel only.`,
      },
      {
        title: '6. Your Rights',
        body: `You have the right to:\n\n• Access the personal data we hold about you.\n• Request correction of inaccurate or incomplete data.\n• Request deletion of your personal data where we have no legitimate basis to retain it.\n• Withdraw consent for marketing communications at any time.\n\nTo exercise any of these rights, please contact us at the details below.`,
      },
      {
        title: '7. Third-Party Links',
        body: `Our website may contain links to external websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies separately.`,
      },
      {
        title: '8. Changes to This Policy',
        body: `We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised effective date. We encourage you to review this page periodically.`,
      },
      {
        title: '9. Contact Us',
        body: `If you have any questions about this Privacy Policy, please contact us:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nAddress: Tashkent, Uzbekistan`,
      },
    ],
  },
  RU: {
    badge: 'Правовая информация',
    title: 'Политика конфиденциальности',
    date: 'Дата вступления в силу: 1 января 2025 года',
    sections: [
      {
        title: 'Введение',
        body: `IRONEX («мы», «нас», «наш») обязуется защищать ваши персональные данные. Настоящая Политика конфиденциальности объясняет, как мы собираем, используем и защищаем информацию, которую вы предоставляете при посещении нашего сайта ironex.uz или при обращении к нам за услугами по обработке металла.`,
      },
      {
        title: '1. Собираемая информация',
        body: `Мы можем собирать следующие типы информации:\n\n• Контактные данные: имя, адрес электронной почты, номер телефона и название компании при заполнении форм запроса или заявки.\n• Данные об использовании: IP-адрес, тип браузера, посещённые страницы и время пребывания на сайте, собираемые автоматически через аналитические инструменты.\n• Данные переписки: сообщения и файлы, которые вы отправляете нам через контактные формы или по электронной почте.\n\nМы не собираем конфиденциальные персональные данные, такие как данные платёжных карт, идентификационные номера или сведения о здоровье.`,
      },
      {
        title: '2. Использование информации',
        body: `Мы используем собранную информацию для:\n\n• Ответа на ваши запросы и предоставления коммерческих предложений по нашим услугам.\n• Обработки заявок на работу, поданных через страницу карьеры.\n• Улучшения качества сайта и предоставляемых услуг.\n• Отправки актуальных обновлений о наших услугах — только при наличии вашего согласия.\n• Соблюдения требований законодательства Республики Узбекистан.`,
      },
      {
        title: '3. Передача данных третьим лицам',
        body: `Мы не продаём, не сдаём в аренду и не передаём ваши персональные данные третьим лицам. Мы можем передавать информацию только в следующих случаях:\n\n• Доверенным поставщикам услуг, помогающим в работе нашего сайта или ведении бизнеса, на основании соглашений о конфиденциальности.\n• По требованию закона, судебного решения или государственного органа Узбекистана.\n• При слиянии или приобретении компании, когда ваши данные могут быть переданы правопреемнику.`,
      },
      {
        title: '4. Хранение данных',
        body: `Мы храним ваши персональные данные только в течение срока, необходимого для достижения целей, описанных в настоящей политике, или в соответствии с требованиями законодательства. Данные из форм запросов, как правило, хранятся до 2 лет. Данные заявлений о приёме на работу хранятся 6 месяцев, если вы не были приняты на работу.`,
      },
      {
        title: '5. Безопасность данных',
        body: `Мы применяем соответствующие технические и организационные меры для защиты ваших персональных данных от несанкционированного доступа, утраты или раскрытия. Наш сайт использует шифрование HTTPS. Доступ к персональным данным имеют только уполномоченные сотрудники.`,
      },
      {
        title: '6. Ваши права',
        body: `Вы имеете право:\n\n• Получить доступ к вашим персональным данным, которые мы храним.\n• Запросить исправление неточных или неполных данных.\n• Запросить удаление ваших персональных данных, если у нас нет законных оснований для их хранения.\n• Отозвать согласие на получение маркетинговых сообщений в любое время.\n\nДля реализации любого из этих прав, пожалуйста, свяжитесь с нами по указанным ниже контактам.`,
      },
      {
        title: '7. Ссылки на сторонние сайты',
        body: `Наш сайт может содержать ссылки на внешние веб-сайты. Мы не несём ответственности за практику конфиденциальности этих сайтов и рекомендуем вам ознакомиться с их политиками конфиденциальности отдельно.`,
      },
      {
        title: '8. Изменения политики',
        body: `Мы можем периодически обновлять настоящую Политику конфиденциальности. Обновлённая версия будет опубликована на этой странице с пересмотренной датой вступления в силу. Рекомендуем регулярно проверять эту страницу.`,
      },
      {
        title: '9. Контакты',
        body: `Если у вас есть вопросы о настоящей Политике конфиденциальности, свяжитесь с нами:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nАдрес: Ташкент, Узбекистан`,
      },
    ],
  },
  UZ: {
    badge: 'Huquqiy ma\'lumot',
    title: 'Maxfiylik siyosati',
    date: 'Kuchga kirish sanasi: 1-yanvar, 2025-yil',
    sections: [
      {
        title: 'Kirish',
        body: `IRONEX ("biz", "bizning") sizning shaxsiy ma'lumotlaringizni himoya qilishga intiladi. Ushbu Maxfiylik siyosati bizning ironex.uz saytimizga tashrif buyurganingizda yoki metall ishlov berish xizmatlarimiz bo'yicha murojaat qilganingizda taqdim etilgan ma'lumotlarni qanday yig'ishimiz, ishlatishimiz va himoya qilishimizni tushuntiradi.`,
      },
      {
        title: '1. Yig\'iladigan ma\'lumotlar',
        body: `Biz quyidagi turdagi ma'lumotlarni yig'ishimiz mumkin:\n\n• Aloqa ma'lumotlari: so'rov yoki ariza shaklini to'ldirishda ism, elektron pochta manzili, telefon raqami va kompaniya nomi.\n• Foydalanish ma'lumotlari: IP-manzil, brauzer turi, tashrif buyurilgan sahifalar va saytda o'tkazilgan vaqt — analitik vositalar orqali avtomatik ravishda yig'iladi.\n• Muloqot ma'lumotlari: aloqa shakllari yoki elektron pochta orqali bizga yuborilgan xabarlar va fayllar.\n\nBiz to'lov karta ma'lumotlari, shaxsiy identifikatsiya raqamlari yoki sog'liq haqidagi ma'lumotlar kabi maxfiy shaxsiy ma'lumotlarni yig'maymiz.`,
      },
      {
        title: '2. Ma\'lumotlardan foydalanish',
        body: `Biz yig'ilgan ma'lumotlardan quyidagi maqsadlarda foydalanamiz:\n\n• Sizning so'rovlaringizga javob berish va xizmatlarimiz bo'yicha tijorat taklif taqdim etish.\n• Kasblar sahifasi orqali yuborilgan ish arizalarini ko'rib chiqish.\n• Sayt sifati va xizmat darajasini yaxshilash.\n• Rozilik bergan bo'lsangiz, xizmatlarimiz haqida yangiliklar yuborish.\n• O'zbekiston Respublikasi qonunchiligiga rioya qilish.`,
      },
      {
        title: '3. Ma\'lumotlarni uchinchi shaxslarga uzatish',
        body: `Biz shaxsiy ma'lumotlaringizni uchinchi shaxslarga sotmaymiz, ijaraga bermaymiz yoki almashmaymiz. Ma'lumotlarni faqat quyidagi hollarda ulashishimiz mumkin:\n\n• Maxfiylik shartnomasi asosida saytimizni boshqarishda yoki biznes yuritishda yordam beradigan ishonchli xizmat ko'rsatuvchilar bilan.\n• O'zbekistonda qonun, sud qarori yoki davlat organi talabi bilan.\n• Kompaniya birlashishi yoki sotib olinishida, ma'lumotlaringiz merosxo'r tashkilotga o'tkazilishi mumkin bo'lganda.`,
      },
      {
        title: '4. Ma\'lumotlarni saqlash muddati',
        body: `Biz shaxsiy ma'lumotlaringizni faqat ushbu siyosatda belgilangan maqsadlarni amalga oshirish uchun zarur bo'lgan muddatda yoki qonun talablariga muvofiq saqlaymiz. So'rov va aloqa shakli ma'lumotlari odatda 2 yilgacha saqlanadi. Ish arizalari ma'lumotlari ishga qabul qilinmagan hollarda 6 oy saqlanadi.`,
      },
      {
        title: '5. Ma\'lumotlar xavfsizligi',
        body: `Biz shaxsiy ma'lumotlaringizni ruxsatsiz kirish, yo'qotish yoki oshkor qilishdan himoya qilish uchun tegishli texnik va tashkiliy choralarni ko'ramiz. Saytimizda HTTPS shifrlash qo'llaniladi. Shaxsiy ma'lumotlarga faqat vakolatli xodimlar kirish huquqiga ega.`,
      },
      {
        title: '6. Sizning huquqlaringiz',
        body: `Sizda quyidagi huquqlar mavjud:\n\n• Biz saqlaydigan shaxsiy ma'lumotlaringizga kirish.\n• Noto'g'ri yoki to'liq bo'lmagan ma'lumotlarni tuzatishni so'rash.\n• Ularni saqlash uchun qonuniy asosimiz bo'lmagan taqdirda ma'lumotlaringizni o'chirishni so'rash.\n• Istalgan vaqtda marketing xabarnomalariga berilgan rozilikni qaytarib olish.\n\nUshbu huquqlardan foydalanish uchun quyidagi aloqa ma'lumotlari orqali biz bilan bog'laning.`,
      },
      {
        title: '7. Uchinchi tomon havolalar',
        body: `Saytimizda tashqi veb-saytlarga havolalar bo'lishi mumkin. Biz ushbu saytlarning maxfiylik amaliyoti uchun javobgar emasmiz va siz ularning maxfiylik siyosatlarini alohida ko'rib chiqishingizni tavsiya qilamiz.`,
      },
      {
        title: '8. Siyosatdagi o\'zgarishlar',
        body: `Biz ushbu Maxfiylik siyosatini vaqti-vaqti bilan yangilab turishimiz mumkin. Yangilangan versiya yangilangan kuchga kirish sanasi bilan ushbu sahifada e'lon qilinadi. Sahifani muntazam tekshirib turishingizni tavsiya qilamiz.`,
      },
      {
        title: '9. Aloqa',
        body: `Ushbu Maxfiylik siyosati bo'yicha savollaringiz bo'lsa, biz bilan bog'laning:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nManzil: Toshkent, O'zbekiston`,
      },
    ],
  },
};

export function PrivacyPolicyFeature() {
  const { language } = useLanguage();
  const lang = content[language] ?? content.EN;

  return (
    <div className="relative pt-20 min-h-screen bg-black">
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none"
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
