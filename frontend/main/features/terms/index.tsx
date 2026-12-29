'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/lib/LanguageContext';

const content = {
  EN: {
    badge: 'Legal',
    title: 'Terms of Service',
    date: 'Effective date: January 1, 2025',
    sections: [
      {
        title: 'Introduction',
        body: `These Terms of Service ("Terms") govern your use of the IRONEX website located at ironex.uz and any services offered by IRONEX Metal Processing ("we", "our", "us"). By accessing our website or engaging our services, you agree to be bound by these Terms.`,
      },
      {
        title: '1. Services',
        body: `IRONEX provides professional metal processing services including but not limited to:\n\n• Precision cutting (laser, plasma, waterjet)\n• Metal fabrication and welding\n• Surface treatment and coating\n• CNC machining and milling\n• Custom metalwork for industrial and commercial applications\n\nService terms, specifications, and pricing are established on a per-project basis through written agreements.`,
      },
      {
        title: '2. Use of Website',
        body: `You agree to use our website only for lawful purposes and in a manner that does not infringe the rights of others. You must not:\n\n• Use the site to transmit spam, malware, or harmful content.\n• Attempt to gain unauthorized access to any part of the website or its systems.\n• Scrape, copy, or redistribute our content without written permission.\n• Misrepresent your identity or affiliation when submitting inquiries.`,
      },
      {
        title: '3. Intellectual Property',
        body: `All content on this website — including text, images, logos, graphics, and design — is the property of IRONEX or its content suppliers and is protected by applicable copyright and intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without prior written consent.`,
      },
      {
        title: '4. Inquiries and Quotes',
        body: `Submitting an inquiry or contact form on our website does not constitute a binding contract. All service engagements are formalized through a separate written agreement or purchase order. Quoted prices are subject to change based on material costs, specifications, and lead times at the time of order confirmation.`,
      },
      {
        title: '5. Limitation of Liability',
        body: `To the fullest extent permitted by law, IRONEX shall not be liable for any indirect, incidental, or consequential damages arising from your use of the website or reliance on information provided therein. The total liability of IRONEX for any claim arising from the use of the website shall not exceed UZS 100,000.`,
      },
      {
        title: '6. Disclaimer of Warranties',
        body: `Our website is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. We do not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components.`,
      },
      {
        title: '7. Third-Party Links',
        body: `Our website may contain links to third-party websites. These links are provided for your convenience only. IRONEX has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.`,
      },
      {
        title: '8. Governing Law',
        body: `These Terms are governed by and construed in accordance with the laws of the Republic of Uzbekistan. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of Tashkent, Uzbekistan.`,
      },
      {
        title: '9. Modifications',
        body: `We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated effective date. Continued use of the website after changes are posted constitutes your acceptance of the revised Terms.`,
      },
      {
        title: '10. Contact',
        body: `For questions about these Terms, please contact us:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nAddress: Tashkent, Uzbekistan`,
      },
    ],
  },
  RU: {
    badge: 'Правовая информация',
    title: 'Условия использования',
    date: 'Дата вступления в силу: 1 января 2025 года',
    sections: [
      {
        title: 'Введение',
        body: `Настоящие Условия использования («Условия») регулируют использование вами сайта IRONEX по адресу ironex.uz и любых услуг, предоставляемых IRONEX Metal Processing («мы», «нас», «наш»). Получая доступ к нашему сайту или пользуясь нашими услугами, вы соглашаетесь соблюдать настоящие Условия.`,
      },
      {
        title: '1. Услуги',
        body: `IRONEX предоставляет профессиональные услуги по обработке металла, включая, но не ограничиваясь:\n\n• Точная резка (лазерная, плазменная, гидроабразивная)\n• Металлообработка и сварка\n• Обработка поверхности и нанесение покрытий\n• CNC-обработка и фрезерование\n• Изготовление металлоконструкций на заказ для промышленных и коммерческих нужд\n\nУсловия, спецификации и стоимость услуг определяются отдельно для каждого проекта на основании письменных договоров.`,
      },
      {
        title: '2. Использование сайта',
        body: `Вы соглашаетесь использовать наш сайт только в законных целях и способами, не нарушающими права других лиц. Вам запрещается:\n\n• Использовать сайт для рассылки спама, вредоносного ПО или вредоносного контента.\n• Пытаться получить несанкционированный доступ к любой части сайта или его систем.\n• Копировать или распространять наш контент без письменного разрешения.\n• Искажать свою личность или принадлежность при отправке запросов.`,
      },
      {
        title: '3. Интеллектуальная собственность',
        body: `Весь контент на данном сайте — включая тексты, изображения, логотипы, графику и дизайн — является собственностью IRONEX или его поставщиков контента и защищён применимым законодательством об авторском праве. Вы не вправе воспроизводить, распространять или создавать производные материалы из нашего контента без предварительного письменного согласия.`,
      },
      {
        title: '4. Запросы и коммерческие предложения',
        body: `Отправка запроса или контактной формы на нашем сайте не является обязывающим договором. Все соглашения об оказании услуг оформляются отдельным письменным договором или заказом на поставку. Указанные цены могут изменяться в зависимости от стоимости материалов, технических условий и сроков изготовления на момент подтверждения заказа.`,
      },
      {
        title: '5. Ограничение ответственности',
        body: `В максимально допустимой законом мере IRONEX не несёт ответственности за какой-либо косвенный, случайный или последующий ущерб, возникший в результате использования вами сайта или доверия к размещённой на нём информации. Общая ответственность IRONEX по любому требованию, связанному с использованием сайта, не может превышать 100 000 сум.`,
      },
      {
        title: '6. Отказ от гарантий',
        body: `Наш сайт предоставляется «как есть» и «по мере доступности» без каких-либо явных или подразумеваемых гарантий. Мы не гарантируем бесперебойную и безошибочную работу сайта, а также его свободу от вирусов и других вредоносных компонентов.`,
      },
      {
        title: '7. Ссылки на сторонние ресурсы',
        body: `Наш сайт может содержать ссылки на сторонние веб-сайты. Эти ссылки предоставлены исключительно для вашего удобства. IRONEX не контролирует содержимое этих сайтов и не несёт ответственности за них или за любой ущерб, возникший в результате их использования.`,
      },
      {
        title: '8. Применимое право',
        body: `Настоящие Условия регулируются и толкуются в соответствии с законодательством Республики Узбекистан. Все споры, возникающие в связи с настоящими Условиями, подлежат рассмотрению в судах города Ташкента, Узбекистан.`,
      },
      {
        title: '9. Изменения условий',
        body: `Мы оставляем за собой право обновлять настоящие Условия в любое время. Изменения будут опубликованы на этой странице с обновлённой датой вступления в силу. Продолжение использования сайта после публикации изменений означает ваше согласие с обновлёнными Условиями.`,
      },
      {
        title: '10. Контакты',
        body: `По вопросам, связанным с настоящими Условиями, обращайтесь:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nАдрес: Ташкент, Узбекистан`,
      },
    ],
  },
  UZ: {
    badge: 'Huquqiy ma\'lumot',
    title: 'Foydalanish shartlari',
    date: 'Kuchga kirish sanasi: 1-yanvar, 2025-yil',
    sections: [
      {
        title: 'Kirish',
        body: `Ushbu Foydalanish shartlari ("Shartlar") ironex.uz saytidan va IRONEX Metal Processing ("biz", "bizning") tomonidan taqdim etiladigan xizmatlardan foydalanishingizni tartibga soladi. Saytimizga kirish yoki xizmatlarimizdan foydalanish orqali siz ushbu Shartlarga rioya qilishga rozilik bildirasiz.`,
      },
      {
        title: '1. Xizmatlar',
        body: `IRONEX quyidagilarni o'z ichiga olgan professional metall ishlov berish xizmatlarini taqdim etadi:\n\n• Aniq kesish (lazer, plazma, gidroabraziv)\n• Metall konstruksiyalar va payvandlash\n• Sirt ishlov berish va qoplama\n• CNC yo'nish va frezerlov\n• Sanoat va tijorat maqsadlari uchun maxsus metall buyumlar\n\nXizmat shartlari, texnik xususiyatlar va narxlar har bir loyiha uchun alohida yozma shartnomalar orqali belgilanadi.`,
      },
      {
        title: '2. Saytdan foydalanish',
        body: `Siz saytimizdan faqat qonuniy maqsadlarda va boshqalarning huquqlarini buzmaydigan tarzda foydalanishga rozilik bildirasiz. Quyidagilar taqiqlanadi:\n\n• Saytni spam, zararli dasturiy ta'minot yoki zararli kontent yuborish uchun ishlatish.\n• Saytning biron bir qismiga yoki tizimlariga ruxsatsiz kirishga urinish.\n• Yozma ruxsatsiz kontentimizni nusxalash yoki tarqatish.\n• So'rov yuborishda shaxsiy ma'lumotlaringizni yoki mansubligingizni noto'g'ri ko'rsatish.`,
      },
      {
        title: '3. Intellektual mulk',
        body: `Ushbu saytdagi barcha kontent — matnlar, rasmlar, logotiplar, grafikalar va dizayn — IRONEX yoki uning kontent etkazib beruvchilariga tegishli bo'lib, amaldagi mualliflik huquqi va intellektual mulk qonunlari bilan himoyalanadi. Oldindan yozma ruxsatsiz kontentimizdan nusxa ko'chirish, tarqatish yoki hosilaviy asarlar yaratish taqiqlanadi.`,
      },
      {
        title: '4. So\'rovlar va tijorat takliflari',
        body: `Saytimizda so'rov yoki aloqa shaklini yuborish majburiy shartnomani anglatmaydi. Barcha xizmat ko'rsatish kelishuvlari alohida yozma shartnoma yoki buyurtma-varaq orqali rasmiylashtiriladi. Ko'rsatilgan narxlar buyurtmani tasdiqlash vaqtida materiallar narxi, texnik xususiyatlar va ishlab chiqarish muddatlariga qarab o'zgarishi mumkin.`,
      },
      {
        title: '5. Javobgarlik cheklovi',
        body: `Qonun ruxsat bergan maksimal darajada, IRONEX saytdan foydalanish yoki unda taqdim etilgan ma'lumotlarga tayangan holda yuzaga kelgan bilvosita yoki oqibatli zararlar uchun javobgar emas. Saytdan foydalanish bilan bog'liq har qanday da'vo bo'yicha IRONEX ning umumiy javobgarligi 100 000 so'mdan oshmasligi kerak.`,
      },
      {
        title: '6. Kafolatlardan voz kechish',
        body: `Saytimiz hech qanday aniq yoki nazarda tutilgan kafolatlarsiz "mavjud holda" va "mavjudlik darajasida" taqdim etiladi. Biz sayt uzluksiz, xatosiz va viruslar yoki boshqa zararli komponentlardan xoli ishlashini kafolatlamaymiz.`,
      },
      {
        title: '7. Uchinchi tomon havolalar',
        body: `Saytimiz uchinchi tomon veb-saytlarga havolalar o'z ichiga olishi mumkin. Bu havolalar faqat sizning qulayligingiz uchun taqdim etilgan. IRONEX ushbu saytlarning mazmunini nazorat qilmaydi va ulardan foydalanish natijasida yuzaga kelishi mumkin bo'lgan har qanday zarar uchun javobgarlikni o'z zimmasiga olmaydi.`,
      },
      {
        title: '8. Qo\'llaniladigan qonunchilik',
        body: `Ushbu Shartlar O'zbekiston Respublikasi qonunchiligiga muvofiq tartibga solinadi va talqin qilinadi. Ushbu Shartlar bilan bog'liq barcha nizolar O'zbekiston, Toshkent shahri sudlarining mutlaq yurisdiktsiyasiga bo'ysunadi.`,
      },
      {
        title: '9. Shartlarni o\'zgartirish',
        body: `Biz istalgan vaqtda ushbu Shartlarni yangilash huquqini saqlab qolamiz. O'zgarishlar yangilangan kuchga kirish sanasi bilan ushbu sahifada e'lon qilinadi. O'zgarishlar e'lon qilingandan so'ng saytdan foydalanishni davom ettirish yangilangan Shartlarni qabul qilganingizni anglatadi.`,
      },
      {
        title: '10. Aloqa',
        body: `Ushbu Shartlar bo'yicha savollar uchun biz bilan bog'laning:\n\nIRONEX Metal Processing\nEmail: info@ironex.uz\nManzil: Toshkent, O'zbekiston`,
      },
    ],
  },
};

export function TermsFeature() {
  const { language } = useLanguage();
  const lang = content[language] ?? content.EN;

  return (
    <div className="relative pt-20 min-h-screen bg-black">
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 left-20 w-80 h-80 rounded-full blur-3xl pointer-events-none"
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
