"""
Seed all default data from the original hardcoded frontend.
Run: python -m app.seeds.seed
"""
from app.database import SessionLocal, engine, Base
from app.models import (
    Product, ProductCategory, TeamMember, Service, GalleryImage,
    Testimonial, Job, AdminUser, SiteSetting,
    AboutJourney, AboutMission, AboutValue,
    Benefit, HomeOffer, Process, Stat,
)
from app.core.security import hash_password
from app.config import settings


def seed_all():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        _seed_admin(db)
        _seed_product_categories(db)
        _seed_products(db)
        _seed_team(db)
        _seed_services(db)
        _seed_gallery(db)
        _seed_testimonials(db)
        _seed_jobs(db)
        _seed_site_settings(db)
        _seed_about_missions(db)
        _seed_about_journey(db)
        _seed_about_values(db)
        _seed_processes(db)
        _seed_stats(db)
        _seed_benefits(db)
        _seed_home_offers(db)
        db.commit()
        print("✅ Seed complete!")
    except Exception as e:
        db.rollback()
        print(f"❌ Seed failed: {e}")
        raise
    finally:
        db.close()


def _seed_admin(db):
    if db.query(AdminUser).count() > 0:
        return
    db.add(AdminUser(
        username=settings.ADMIN_USERNAME,
        email=settings.ADMIN_EMAIL,
        hashed_password=hash_password(settings.ADMIN_PASSWORD),
        is_active=True,
        is_superuser=True,
    ))
    print("  → Admin user created")


def _seed_product_categories(db):
    if db.query(ProductCategory).count() > 0:
        return
    cats = [
        ProductCategory(slug="structural",    name_en="Structural",    name_ru="Конструкционный", name_uz="Konstruktsion", order_index=1, is_active=True),
        ProductCategory(slug="automotive",    name_en="Automotive",    name_ru="Автомобильный",   name_uz="Avtomobil",     order_index=2, is_active=True),
        ProductCategory(slug="industrial",    name_en="Industrial",    name_ru="Промышленный",    name_uz="Sanoat",        order_index=3, is_active=True),
        ProductCategory(slug="architectural", name_en="Architectural", name_ru="Архитектурный",   name_uz="Arxitektura",   order_index=4, is_active=True),
    ]
    db.add_all(cats)
    print("  → Product categories seeded")


def _seed_products(db):
    if db.query(Product).count() > 0:
        return
    products = [
        Product(
            name_en="Structural Steel Beams",
            name_ru="Конструкционные стальные балки",
            name_uz="Konstruksion po'lat ballar",
            description_en="Heavy-duty I-beams and H-beams for construction applications",
            description_ru="Тяжелые двутавровые и Н-образные балки для строительных применений",
            description_uz="Qurilish uchun og'ir I-ballar va H-ballar",
            category="structural",
            price="€45.00/m",
            image="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=1080",
            specs=["Grade S355", "100-400mm", "CE Certified"],
            featured=True,
            order_index=0,
        ),
        Product(
            name_en="Precision Cut Plates",
            name_ru="Пластины точной резки",
            name_uz="Aniq kesilgan plitalar",
            description_en="Laser-cut metal plates with tolerances up to ±0.05mm",
            description_ru="Лазерно-резаные металлические пластины с допусками до ±0,05 мм",
            description_uz="±0.05mm gacha toleransli lazerli kesish metall plitalari",
            category="industrial",
            price="€32.00/kg",
            image="https://images.unsplash.com/photo-1531053326607-9d349096d887?w=1080",
            specs=["Various metals", "Custom sizes", "High precision"],
            featured=False,
            order_index=1,
        ),
        Product(
            name_en="Automotive Components",
            name_ru="Автомобильные компоненты",
            name_uz="Avtomobil tarkibiy qismlari",
            description_en="Custom fabricated parts for automotive industry",
            description_ru="Детали изготовленные на заказ для автомобильной промышленности",
            description_uz="Avtomobil sanoati uchun maxsus ishlab chiqarilgan qismlar",
            category="automotive",
            price="€18.50/unit",
            image="https://images.unsplash.com/photo-1694471916664-fd635ed45ab3?w=1080",
            specs=["ISO/TS 16949", "Batch production", "Quality tested"],
            featured=True,
            order_index=2,
        ),
        Product(
            name_en="Decorative Panels",
            name_ru="Декоративные панели",
            name_uz="Dekorativ panellar",
            description_en="Powder-coated architectural panels in any RAL color",
            description_ru="Порошково-окрашенные архитектурные панели в любом цвете RAL",
            description_uz="Har qanday RAL rangida kukunli bo'yalgan arxitektura panellari",
            category="architectural",
            price="€85.00/m²",
            image="https://images.unsplash.com/photo-1629728849536-02e9fe984513?w=1080",
            specs=["Custom colors", "Weather resistant", "Modern designs"],
            featured=False,
            order_index=3,
        ),
        Product(
            name_en="Welded Structures",
            name_ru="Сварные конструкции",
            name_uz="Payvandlangan konstruksiyalar",
            description_en="Complex welded assemblies for industrial applications",
            description_ru="Сложные сварные сборки для промышленных применений",
            description_uz="Sanoat uchun murakkab payvandlangan yig'malar",
            category="industrial",
            price="€125.00/unit",
            image="https://images.unsplash.com/photo-1561536441-01351ded5ffd?w=1080",
            specs=["Certified welders", "X-ray tested", "Custom design"],
            featured=False,
            order_index=4,
        ),
        Product(
            name_en="Aluminum Extrusions",
            name_ru="Алюминиевые профили",
            name_uz="Alyuminiy ekstruziyalar",
            description_en="Anodized aluminum profiles for modern architecture",
            description_ru="Анодированные алюминиевые профили для современной архитектуры",
            description_uz="Zamonaviy arxitektura uchun anodlangan alyuminiy profillar",
            category="architectural",
            price="€28.00/m",
            image="https://images.unsplash.com/photo-1759159091728-e2c87b9d9315?w=1080",
            specs=["EN standards", "Various finishes", "Lightweight"],
            featured=True,
            order_index=5,
        ),
        Product(
            name_en="Custom Brackets",
            name_ru="Кронштейны на заказ",
            name_uz="Maxsus kronshteynlar",
            description_en="Heavy-duty mounting brackets and supports",
            description_ru="Тяжелые монтажные кронштейны и опоры",
            description_uz="Og'ir montaj kronshteynlari va tayanch konstruksiyalari",
            category="structural",
            price="€15.00/unit",
            image="https://images.unsplash.com/photo-1716126825412-c6c24bfb26e7?w=1080",
            specs=["Load tested", "Galvanized", "Stock available"],
            featured=False,
            order_index=6,
        ),
        Product(
            name_en="Precision Machined Parts",
            name_ru="Детали точной обработки",
            name_uz="Aniq ishlangan qismlar",
            description_en="CNC machined components with tight tolerances",
            description_ru="Компоненты с ЧПУ-обработкой с жесткими допусками",
            description_uz="Qat'iy toleransli CNC ishlov berilgan qismlar",
            category="automotive",
            price="€42.00/unit",
            image="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=1080",
            specs=["CNC machining", "±0.01mm", "Batch sizes"],
            featured=False,
            order_index=7,
        ),
    ]
    db.add_all(products)
    print("  → Products seeded")


def _seed_team(db):
    if db.query(TeamMember).count() > 0:
        return
    members = [
        TeamMember(
            name_en="John Anderson", name_ru="Джон Андерсон", name_uz="Jon Anderson",
            position_en="Chief Executive Officer", position_ru="Генеральный директор", position_uz="Bosh direktor",
            bio_en="20+ years in metal processing industry, leading innovation and growth",
            bio_ru="20+ лет в металлообрабатывающей отрасли, лидер инноваций и роста",
            bio_uz="Metall ishlov berish sohasida 20+ yillik tajriba, innovatsiya va o'sishni boshqarish",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["MBA from INSEAD", "Industry Innovation Award 2022", "Published Author"],
            order_index=0,
        ),
        TeamMember(
            name_en="Sarah Mitchell", name_ru="Сара Митчелл", name_uz="Sara Mitchell",
            position_en="Operations Director", position_ru="Директор по операциям", position_uz="Operatsiyalar direktori",
            bio_en="Expert in lean manufacturing and process optimization",
            bio_ru="Эксперт в области бережливого производства и оптимизации процессов",
            bio_uz="Tejamkor ishlab chiqarish va jarayonlarni optimallashtirish bo'yicha mutaxassis",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["Six Sigma Black Belt", "15 years experience", "Process Excellence Award"],
            order_index=1,
        ),
        TeamMember(
            name_en="Michael Chen", name_ru="Майкл Чен", name_uz="Maykl Chen",
            position_en="Technical Director", position_ru="Технический директор", position_uz="Texnik direktor",
            bio_en="Leading cutting-edge technology integration and R&D initiatives",
            bio_ru="Лидер внедрения передовых технологий и НИОКР",
            bio_uz="Ilg'or texnologiyalarni joriy etish va NIOKR tashabbuslarini boshqarish",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["PhD in Materials Science", "30+ patents", "Innovation Award Winner"],
            order_index=2,
        ),
        TeamMember(
            name_en="Emma Rodriguez", name_ru="Эмма Родригес", name_uz="Emma Rodriges",
            position_en="Quality Assurance Manager", position_ru="Менеджер по обеспечению качества", position_uz="Sifatni ta'minlash menejeri",
            bio_en="Ensuring excellence through rigorous quality control standards",
            bio_ru="Обеспечение совершенства через строгие стандарты контроля качества",
            bio_uz="Qat'iy sifat nazorati standartlari orqali a'lochililikni ta'minlash",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["ISO Lead Auditor", "Quality Excellence Award", "12 years experience"],
            order_index=3,
        ),
        TeamMember(
            name_en="David Thompson", name_ru="Дэвид Томпсон", name_uz="Devid Tompson",
            position_en="Sales Director", position_ru="Директор по продажам", position_uz="Savdo direktori",
            bio_en="Building strategic partnerships and driving market expansion",
            bio_ru="Построение стратегических партнерств и развитие рынка",
            bio_uz="Strategik hamkorliklarni yaratish va bozorni kengaytirish",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["Top Sales Performer 2023", "Customer Excellence Award", "MBA in Marketing"],
            order_index=4,
        ),
        TeamMember(
            name_en="Lisa Wagner", name_ru="Лиза Вагнер", name_uz="Liza Vagner",
            position_en="Production Manager", position_ru="Менеджер по производству", position_uz="Ishlab chiqarish menejeri",
            bio_en="Optimizing production workflows for maximum efficiency",
            bio_ru="Оптимизация производственных процессов для максимальной эффективности",
            bio_uz="Maksimal samaradorlik uchun ishlab chiqarish jarayonlarini optimallashtirish",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["Lean Manufacturing Expert", "Safety Excellence Award", "18 years experience"],
            order_index=5,
        ),
        TeamMember(
            name_en="Robert Kumar", name_ru="Роберт Кумар", name_uz="Robert Kumar",
            position_en="Engineering Lead", position_ru="Ведущий инженер", position_uz="Bosh muhandis",
            bio_en="Designing innovative solutions for complex challenges",
            bio_ru="Разработка инновационных решений для сложных задач",
            bio_uz="Murakkab vazifalar uchun innovatsion yechimlarni ishlab chiqish",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["Chartered Engineer", "Design Excellence Award", "CAD/CAM Expert"],
            order_index=6,
        ),
        TeamMember(
            name_en="Anna Petrov", name_ru="Анна Петрова", name_uz="Anna Petrov",
            position_en="Customer Relations", position_ru="Работа с клиентами", position_uz="Mijozlar bilan ishlash",
            bio_en="Dedicated to exceptional client satisfaction and support",
            bio_ru="Преданность исключительному удовлетворению клиентов и поддержке",
            bio_uz="Mijozlarni qoniqtirish va qo'llab-quvvatlashga bag'ishlangan",
            image="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080",
            achievements=["Customer Service Award", "10 years experience", "Multilingual"],
            order_index=7,
        ),
    ]
    db.add_all(members)
    print("  → Team members seeded")


def _seed_services(db):
    if db.query(Service).count() > 0:
        return
    services = [
        Service(
            title_en="Metal Cutting", title_ru="Резка металла", title_uz="Metall kesish",
            tagline_en="Precision Cutting Services", tagline_ru="Прецизионные услуги резки", tagline_uz="Aniq kesish xizmatlari",
            description_en="State-of-the-art laser and plasma cutting technology delivering exceptional precision, clean edges, and complex geometries for any metal type.",
            description_ru="Лазерные и плазменные технологии резки, обеспечивающие исключительную точность, чистые кромки и сложные геометрии для любого вида металла.",
            description_uz="Har qanday metall turi uchun ajoyib aniqlik, toza qirralar va murakkab geometriyalarni ta'minlovchi zamonaviy lazer va plazma kesish texnologiyasi.",
            image="https://images.unsplash.com/photo-1531053326607-9d349096d887?w=1080",
            features_en=["Laser cutting up to 30mm thickness", "Plasma cutting for heavy materials", "CNC precision control", "Complex pattern capabilities", "Minimal material waste", "Fast turnaround times"],
            features_ru=["Лазерная резка до 30 мм толщиной", "Плазменная резка тяжелых материалов", "ЧПУ прецизионное управление", "Сложные узоры", "Минимальные отходы материала", "Быстрые сроки"],
            features_uz=["30mm qalinlikkacha lazer kesish", "Og'ir materiallar uchun plazma kesish", "CNC aniqlik boshqaruvi", "Murakkab naqsh imkoniyatlari", "Minimal material isrof", "Tez bajarish muddatlari"],
            specs=[{"label": "Tolerance", "value": "±0.05mm"}, {"label": "Max Size", "value": "3000x1500mm"}, {"label": "Materials", "value": "Steel, Aluminum, Stainless"}],
            order_index=0,
        ),
        Service(
            title_en="Metal Bending", title_ru="Гибка металла", title_uz="Metall egish",
            tagline_en="Professional Bending Services", tagline_ru="Профессиональные услуги гибки", tagline_uz="Professional egish xizmatlari",
            description_en="Precision metal bending and forming services using advanced CNC press brakes, handling various materials and thicknesses with consistent quality.",
            description_ru="Точные услуги гибки и формовки металла с использованием современных ЧПУ листогибочных прессов.",
            description_uz="Turli materiallar va qalinliklarni doimiy sifat bilan qayta ishlash uchun ilg'or CNC press-frena yordamida aniq metall egish xizmatlari.",
            image="https://images.unsplash.com/photo-1629728849536-02e9fe984513?w=1080",
            features_en=["CNC press brake bending", "Up to 6mm steel thickness", "Complex bend sequences", "Precision angle control", "Multiple bend operations", "Custom tooling available"],
            features_ru=["Гибка на ЧПУ листогибочном прессе", "До 6 мм стальной толщины", "Сложные последовательности гибки", "Управление точностью угла", "Многократные операции гибки", "Доступна специальная оснастка"],
            features_uz=["CNC press-fren egish", "6mm gacha po'lat qalinligi", "Murakkab egish ketma-ketligi", "Aniq burchak boshqaruvi", "Ko'p egish operatsiyalari", "Maxsus asbob-uskunalar mavjud"],
            specs=[{"label": "Accuracy", "value": "±0.5°"}, {"label": "Max Length", "value": "3000mm"}, {"label": "Thickness", "value": "Up to 6mm"}],
            order_index=1,
        ),
        Service(
            title_en="Metal Forming", title_ru="Формовка металла", title_uz="Metall shakllantirish",
            tagline_en="Expert Forming Services", tagline_ru="Экспертные услуги формовки", tagline_uz="Ekspert shakllantirish xizmatlari",
            description_en="Professional metal forming and shaping services creating custom components and complex geometries from various metal materials to exact specifications.",
            description_ru="Профессиональные услуги по формовке и придании формы металлу для создания нестандартных компонентов.",
            description_uz="Turli metall materiallardan aniq spesifikatsiyalarga muvofiq maxsus komponentlar va murakkab geometriyalarni yaratish.",
            image="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=1080",
            features_en=["Sheet metal forming", "Roll forming services", "Stamping and punching", "Deep drawing capabilities", "Custom shape creation", "Prototype to production"],
            features_ru=["Формовка листового металла", "Прокатное профилирование", "Штамповка и пробивка", "Вытяжка", "Создание нестандартных форм", "От прототипа до серии"],
            features_uz=["Varaqli metall shakllantirish", "Prokatlash xizmatlari", "Shtamplash va teshish", "Chuqur torish imkoniyatlari", "Maxsus shakllar yaratish", "Prototipdan ishlab chiqarishgacha"],
            specs=[{"label": "Precision", "value": "±0.1mm"}, {"label": "Materials", "value": "All metal types"}, {"label": "Capacity", "value": "500+ parts/day"}],
            order_index=2,
        ),
    ]
    db.add_all(services)
    print("  → Services seeded")


def _seed_gallery(db):
    if db.query(GalleryImage).count() > 0:
        return
    images = [
        GalleryImage(src="https://images.unsplash.com/photo-1629728849536-02e9fe984513?w=1080", title="Industrial Complex Installation", category="Industrial", description="Large-scale structural steel installation for manufacturing facility", order_index=0),
        GalleryImage(src="https://images.unsplash.com/photo-1531053326607-9d349096d887?w=1080", title="Precision Metal Fabrication", category="Fabrication", description="Custom fabricated components with laser precision", order_index=1),
        GalleryImage(src="https://images.unsplash.com/photo-1561536441-01351ded5ffd?w=1080", title="Advanced Welding Projects", category="Welding", description="Expert welding services for critical applications", order_index=2),
        GalleryImage(src="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=1080", title="Steel Manufacturing Excellence", category="Manufacturing", description="High-quality steel processing and finishing", order_index=3),
        GalleryImage(src="https://images.unsplash.com/photo-1759159091728-e2c87b9d9315?w=1080", title="Modern Machinery Integration", category="Technology", description="State-of-the-art equipment and automation", order_index=4),
        GalleryImage(src="https://images.unsplash.com/photo-1716126825412-c6c24bfb26e7?w=1080", title="Factory Interior Design", category="Infrastructure", description="Modern facility with optimized workflow", order_index=5),
        GalleryImage(src="https://images.unsplash.com/photo-1694471916664-fd635ed45ab3?w=1080", title="Product Showcase", category="Products", description="Range of finished products and components", order_index=6),
        GalleryImage(src="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=1080", title="Team Collaboration", category="Team", description="Expert team delivering excellence", order_index=7),
    ]
    db.add_all(images)
    print("  → Gallery images seeded")


def _seed_testimonials(db):
    if db.query(Testimonial).count() > 0:
        return
    testimonials = [
        Testimonial(name="Michael Stevens", company="BuildCorp Industries", role="Project Manager", rating=5, text="MetalPro exceeded all our expectations. Their precision cutting services and attention to detail are unmatched. We've partnered with them on multiple projects and they consistently deliver outstanding results.", order_index=0),
        Testimonial(name="Sarah Johnson", company="AutoTech Solutions", role="Operations Director", rating=5, text="The quality of their fabrication work is exceptional. Fast turnaround times, competitive pricing, and excellent customer service. They've become our go-to partner for all metal processing needs.", order_index=1),
        Testimonial(name="David Martinez", company="Urban Architecture", role="Lead Architect", rating=5, text="Working with MetalPro has been a game-changer for our architectural projects. Their surface treatment capabilities and custom solutions have brought our designs to life beautifully.", order_index=2),
    ]
    db.add_all(testimonials)
    print("  → Testimonials seeded")


def _seed_jobs(db):
    if db.query(Job).count() > 0:
        return
    jobs = [
        Job(
            title_en="Senior Metal Fabricator", title_ru="Старший слесарь по металлу", title_uz="Katta metall ishlov beruvchi",
            department_en="Production", department_ru="Производство", department_uz="Ishlab chiqarish",
            location="Tashkent, Uzbekistan", type="Full-time",
            description_en="Experienced fabricator needed for precision metal work. Must have 5+ years experience with TIG/MIG welding and CNC operation.",
            description_ru="Опытный слесарь для точных металлических работ. Требуется 5+ лет опыта работы с TIG/MIG сваркой и ЧПУ.",
            description_uz="Aniq metall ishlari uchun tajribali ishlov beruvchi kerak. TIG/MIG payvandlash va CNC bilan 5+ yillik tajriba.",
            requirements_en=["5+ years metal fabrication experience", "Proficiency in TIG, MIG welding", "CNC machine operation skills", "Blueprint reading ability", "ISO quality standards knowledge"],
            requirements_ru=["5+ лет опыта металлообработки", "Владение TIG, MIG сваркой", "Навыки работы на ЧПУ", "Умение читать чертежи", "Знание стандартов качества ISO"],
            requirements_uz=["5+ yillik metall ishlov berish tajribasi", "TIG, MIG payvandlashni bilish", "CNC mashina boshqarish ko'nikmalari", "Chizma o'qish qobiliyati", "ISO sifat standartlarini bilish"],
            order_index=0,
        ),
        Job(
            title_en="CNC Operator", title_ru="Оператор ЧПУ", title_uz="CNC operatori",
            department_en="Manufacturing", department_ru="Производство", department_uz="Ishlab chiqarish",
            location="Tashkent, Uzbekistan", type="Full-time",
            description_en="Operate and maintain CNC cutting machines. Previous experience with laser/plasma cutting preferred.",
            description_ru="Управлять и обслуживать станки с ЧПУ. Предпочтителен опыт лазерной/плазменной резки.",
            description_uz="CNC kesish mashinalarini boshqarish va texnik xizmat ko'rsatish. Lazer/plazma kesish tajribasi afzal.",
            requirements_en=["2+ years CNC operation experience", "Laser/plasma cutting knowledge", "Technical drawing comprehension", "Quality control experience", "Safety procedures knowledge"],
            requirements_ru=["2+ лет опыта работы на ЧПУ", "Знание лазерной/плазменной резки", "Понимание технических чертежей", "Опыт контроля качества", "Знание техники безопасности"],
            requirements_uz=["2+ yillik CNC ish tajribasi", "Lazer/plazma kesishni bilish", "Texnik chizmalarni tushunish", "Sifat nazorati tajribasi", "Xavfsizlik tartiblarini bilish"],
            order_index=1,
        ),
        Job(
            title_en="Quality Control Inspector", title_ru="Инспектор по контролю качества", title_uz="Sifat nazorati inspektori",
            department_en="Quality Assurance", department_ru="Обеспечение качества", department_uz="Sifatni ta'minlash",
            location="Tashkent, Uzbekistan", type="Full-time",
            description_en="Ensure all products meet ISO standards. Perform inspections and maintain quality documentation.",
            description_ru="Обеспечить соответствие продукции стандартам ISO. Проводить проверки и вести документацию.",
            description_uz="Barcha mahsulotlar ISO standartlariga javob berishini ta'minlash. Tekshirishlar o'tkazish va hujjatlarni yuritish.",
            requirements_en=["3+ years QC experience", "ISO 9001 knowledge", "Measurement tools proficiency", "Attention to detail", "Documentation skills"],
            requirements_ru=["3+ лет опыта контроля качества", "Знание ISO 9001", "Владение измерительными инструментами", "Внимание к деталям", "Навыки документирования"],
            requirements_uz=["3+ yillik sifat nazorati tajribasi", "ISO 9001 bilimi", "O'lchov asboblarini bilish", "Tafsilotlarga e'tibor", "Hujjatlashtirish ko'nikmalari"],
            order_index=2,
        ),
        Job(
            title_en="Project Manager", title_ru="Менеджер проекта", title_uz="Loyiha menejeri",
            department_en="Management", department_ru="Управление", department_uz="Boshqaruv",
            location="Tashkent, Uzbekistan", type="Full-time",
            description_en="Lead metal processing projects from concept to delivery. Coordinate teams and ensure timely completion.",
            description_ru="Руководить проектами металлообработки от концепции до сдачи. Координировать команды.",
            description_uz="Metall qayta ishlash loyihalarini kontseptsiyadan yetkazib berishgacha boshqarish.",
            requirements_en=["Project management experience", "Metal processing knowledge", "Team leadership skills", "Client communication ability", "Budget management"],
            requirements_ru=["Опыт управления проектами", "Знание металлообработки", "Навыки руководства командой", "Умение общаться с клиентами", "Управление бюджетом"],
            requirements_uz=["Loyiha boshqaruv tajribasi", "Metall qayta ishlash bilimi", "Jamoa rahbarlik ko'nikmalari", "Mijoz muloqot qobiliyati", "Byudjet boshqaruvi"],
            order_index=3,
        ),
    ]
    db.add_all(jobs)
    print("  → Jobs seeded")


def _seed_site_settings(db):
    if db.query(SiteSetting).count() > 0:
        return
    settings_data = [
        SiteSetting(key="home_hero", value={
            "badge":       {"en": "Reliable and Well-Crafted Metal Services", "ru": "Надёжные и качественные услуги по металлу", "uz": "Ishonchli va sifatli metall xizmatlari"},
            "title1":      {"en": "Precision Meets", "ru": "Точность встречает", "uz": "Aniqlik"},
            "title2":      {"en": "Innovation", "ru": "Инновации", "uz": "Innovatsiyaga yetaklaydi"},
            "description": {"en": "Leading European metal processing company delivering cutting-edge solutions with unmatched quality and reliability", "ru": "Ведущая европейская компания по обработке металла, предоставляющая передовые решения с непревзойденным качеством и надежностью", "uz": "Yetakchi Yevropa metall ishlov berish kompaniyasi tengsiz sifat va ishonchlilik bilan zamonaviy yechimlarni taqdim etadi"},
            "btn_start":   {"en": "Get Started", "ru": "Начать", "uz": "Boshlash"},
            "btn_services":{"en": "Our Services", "ru": "Наши услуги", "uz": "Xizmatlarimiz"},
        }),
        SiteSetting(key="home_stats", value=[
            {"value": "10+",   "label": {"en": "Years Experience",    "ru": "Лет опыта",              "uz": "Yillik tajriba"}},
            {"value": "3500+", "label": {"en": "Projects Completed",  "ru": "Проектов завершено",      "uz": "Tugallangan loyihalar"}},
            {"value": "98%",   "label": {"en": "Client Satisfaction", "ru": "Довольных клиентов",      "uz": "Mijozlar qoniqishi"}},
            {"value": "20+",   "label": {"en": "Team Members",        "ru": "Членов команды",          "uz": "Jamoa a'zolari"}},
        ]),
        SiteSetting(key="home_services_meta", value={
            "badge":       {"en": "Our Services",    "ru": "Наши услуги",           "uz": "Xizmatlarimiz"},
            "title":       {"en": "What We Offer",   "ru": "Что мы предлагаем",     "uz": "Biz nima taklif qilamiz"},
            "description": {"en": "Comprehensive metal processing solutions powered by cutting-edge technology and expert craftsmanship", "ru": "Комплексные решения по обработке металла на базе передовых технологий и экспертного мастерства", "uz": "Zamonaviy texnologiya va ekspert mahorati bilan quvvatlangan kompleks metall ishlov berish yechimlari"},
            "learn_more":  {"en": "Learn More",      "ru": "Узнать больше",          "uz": "Batafsil"},
            "services": [
                {"title": {"en": "Cut with precision", "ru": "Точная резка", "uz": "Aniq kesish"}, "description": {"en": "High-precision laser and plasma cutting technology provides you with clean and accurate edges.", "ru": "Высокоточная лазерная и плазменная технология резки обеспечивает чистые и точные кромки.", "uz": "Yuqori aniqlikdagi lazer va plazma kesish texnologiyasi sizga toza va aniq qirralarni ta'minlaydi."}},
                {"title": {"en": "Thick metal and bending up to 6 m.", "ru": "Гибка толстого металла до 6 м.", "uz": "Qalin metall va 6 m gacha bukish."}, "description": {"en": "We offer bending services for metal and corrugated sheet products with thicknesses ranging from 0.2 to 2 mm, with lengths up to 6.2 meters.", "ru": "Мы предлагаем услуги по гибке металла и гофрированных листовых изделий толщиной от 0,2 до 2 мм, длиной до 6,2 метра.", "uz": "Biz qalinligi 0,2 dan 2 mm gacha, uzunligi 6,2 metrgacha bo'lgan metall va gofrolangan list mahsulotlarini bukish xizmatlarini taklif etamiz."}},
                {"title": {"en": "Profiled Sheeting and Accessories", "ru": "Профлист и комплектующие", "uz": "Proflist va aksessuarlar"}, "description": {"en": "We offer profiled sheeting products in various thicknesses and colors, as well as the necessary accessories for installation and finishing.", "ru": "Мы предлагаем профлист различной толщины и цветов, а также необходимые комплектующие для монтажа и отделки.", "uz": "Biz turli qalinlik va rangdagi proflist mahsulotlari, shuningdek, o'rnatish va pardozlash uchun zarur aksessuarlarni taklif etamiz."}},
            ],
        }),
        SiteSetting(key="home_about_section", value={
            "badge":          {"en": "About Ironex", "ru": "Об Ironex", "uz": "Ironex haqida"},
            "title":          {"en": "A company that has been creating leading quality in metal processing since 2013.", "ru": "Компания, которая создаёт лидирующее качество в обработке металла с 2013 года.", "uz": "2013 yildan beri metall ishlov berishda yetakchi sifat yaratib kelayotgan kompaniya."},
            "description":    {"en": "With more than 10 years of experience, Ironex is today considered one of the strong participants in metal processing in Europe. Our work is driven by the principles of innovation, quality, and customer satisfaction.", "ru": "Имея более 10 лет опыта, Ironex сегодня считается одним из сильных участников в обработке металла в Европе. Наша работа основана на принципах инноваций, качества и удовлетворенности клиентов.", "uz": "10 yildan ortiq tajribaga ega Ironex bugungi kunda Yevropada metall ishlov berishning kuchli ishtirokchilaridan biri hisoblanadi. Bizning ishimiz innovatsiya, sifat va mijozlar qoniqishi tamoyillariga asoslangan."},
            "discover_story": {"en": "Discover Our Story", "ru": "Узнать нашу историю", "uz": "Bizning hikoyamiz"},
            "features":       {"en": ["ISO 9001:2015 Certified","Advanced CNC Technology","12/6 customer support","Individual customer approach","Quality Inspection","Order-specific solutions"], "ru": ["Сертификат ISO 9001:2015","Передовые ЧПУ технологии","Поддержка 12/6","Индивидуальный подход к клиенту","Контроль качества","Решения под заказ"], "uz": ["ISO 9001:2015 sertifikatlangan","Ilg'or CNC texnologiyasi","12/6 mijozlarni qo'llab-quvvatlash","Mijozga individual yondashuv","Sifat nazorati","Buyurtmaga moslashtirilgan yechimlar"]},
        }),
        SiteSetting(key="home_cta", value={
            "title":       {"en": "Ready to start building your project?", "ru": "Готовы начать свой проект?", "uz": "Loyihangizni boshlashga tayyormisiz?"},
            "description": {"en": "Get in touch with our team today and discover how we can bring your vision to life", "ru": "Свяжитесь с нашей командой сегодня и узнайте, как мы можем воплотить ваше видение в жизнь", "uz": "Bugun bizning jamoa bilan bog'laning va biz sizning g'oyangizni hayotga qanday tatbiq etishimiz mumkinligini bilib oling"},
            "contact_btn": {"en": "Contact Us Today", "ru": "Связаться с нами", "uz": "Bugun biz bilan bog'laning"},
        }),
        SiteSetting(key="about_hero", value={
            "badge":       {"en": "About MetalPro", "ru": "О MetalPro", "uz": "MetalPro haqida"},
            "title":       {"en": "Excellence in Metal Cutting, Bending & Forming", "ru": "Превосходство в резке, гибке и формовке металла", "uz": "Metall kesish, bukish va shakillantirishda mukammallik"},
            "description": {"en": "A legacy of innovation, quality, and dedication to providing professional metal processing services", "ru": "Наследие инноваций, качества и преданности предоставлению профессиональных услуг по обработке металла", "uz": "Innovatsiya, sifat va professional metall ishlov berish xizmatlarini taqdim etishga sodiqlik merosi"},
        }),
        SiteSetting(key="about_mission", value={
            "title": {"en": "Our Mission", "ru": "Наша миссия", "uz": "Bizning missiyamiz"},
            "text":  {"en": "To deliver exceptional metal cutting, bending, and forming services that exceed industry standards through precision, innovation, and unwavering commitment to quality.", "ru": "Предоставлять исключительные услуги по резке, гибке и формовке металла, превосходящие отраслевые стандарты через точность, инновации и неизменную приверженность качеству.", "uz": "Aniqlik, innovatsiya va sifatga bo'lgan qat'iy sodiqlik orqali sanoat standartlaridan oshib ketadigan ajoyib metall kesish, bukish va shakillantirish xizmatlarini taqdim etish."},
        }),
        SiteSetting(key="about_vision", value={
            "title": {"en": "Our Vision", "ru": "Наше видение", "uz": "Bizning qarashimiz"},
            "text":  {"en": "To be recognized as the most trusted metal processing service provider, setting new benchmarks for excellence, precision, and customer satisfaction.", "ru": "Быть признанными самым надежным поставщиком услуг по обработке металла, устанавливая новые стандарты совершенства, точности и удовлетворенности клиентов.", "uz": "Eng ishonchli metall ishlov berish xizmati provayderi sifatida tan olinish, mukammallik, aniqlik va mijozlar qoniqishi uchun yangi standartlarni belgilash."},
        }),
        SiteSetting(key="about_journey", value={
            "title":       {"en": "Our Journey", "ru": "Наш путь", "uz": "Bizning yo'limiz"},
            "description": {"en": "A timeline of milestones that shaped us into the industry leader we are today", "ru": "Хронология вех, которые сформировали нас в отраслевого лидера", "uz": "Bizni bugungi sanoat yetakchisiga aylantirgan muhim bosqichlarning xronologiyasi"},
        }),
        SiteSetting(key="about_values", value={
            "title":       {"en": "Our Core Values", "ru": "Наши основные ценности", "uz": "Bizning asosiy qadriyatlarimiz"},
            "description": {"en": "The principles that guide every decision and drive our commitment to excellence", "ru": "Принципы, которые направляют каждое решение и способствуют нашей приверженности совершенству", "uz": "Har bir qarorni boshqaradigan va mukammallikka sodiqligimizni ta'minlaydigan tamoyillar"},
        }),
        SiteSetting(key="about_certifications", value={
            "badge":       {"en": "Certifications & Standards", "ru": "Сертификаты и стандарты", "uz": "Sertifikatlar va standartlar"},
            "title":       {"en": "Internationally Recognized Quality", "ru": "Международно признанное качество", "uz": "Xalqaro tan olingan sifat"},
            "description": {"en": "Our commitment to excellence is validated by numerous international certifications and industry standards.", "ru": "Наша приверженность совершенству подтверждена многочисленными международными сертификатами.", "uz": "Mukammallikka sodiqligimiz ko'plab xalqaro sertifikatlar va sanoat standartlari bilan tasdiqlanadi."},
            "items": ["ISO 9001:2015 Quality Management", "ISO 14001:2015 Environmental Management", "ISO 45001:2018 Occupational Health & Safety", "CE Marking Compliance", "REACH Regulation Certified", "Energy Star Partner"],
            "projects_label": {"en": "Projects Completed", "ru": "Завершённых проектов", "uz": "Bajarilgan loyihalar"},
        }),
        SiteSetting(key="about_stats", value=[
            {"value": "98%",  "label": {"en": "Client Retention", "ru": "Удержание клиентов",  "uz": "Mijozlarni saqlash"}},
            {"value": "20+",  "label": {"en": "Expert Team",      "ru": "Экспертная команда",  "uz": "Mutaxassis jamoa"}},
            {"value": "10+",  "label": {"en": "Years Experience", "ru": "Лет опыта",            "uz": "Yillik tajriba"}},
            {"value": "12/6", "label": {"en": "Support",          "ru": "Поддержка",            "uz": "Qo'llab-quvvatlash"}},
        ]),
    ]
    db.add_all(settings_data)
    print("  → Site settings seeded")


def _seed_about_missions(db):
    if db.query(AboutMission).count() > 0:
        return
    missions = [
        AboutMission(
            title_en="Quality First",
            title_ru="Качество прежде всего",
            title_uz="Sifat birinchi",
            text_en="We maintain the highest quality standards in every project, ensuring precision and excellence in every detail.",
            text_ru="Мы поддерживаем высочайшие стандарты качества в каждом проекте, обеспечивая точность и совершенство.",
            text_uz="Biz har bir loyihada eng yuqori sifat standartlarini saqlaymiz, har bir tafsilotda aniqlik va mukammallikni ta'minlaymiz.",
            icon="Shield",
        ),
        AboutMission(
            title_en="Innovation",
            title_ru="Инновации",
            title_uz="Innovatsiya",
            text_en="Continuously adopting cutting-edge technologies to stay ahead in metal processing and deliver better results.",
            text_ru="Постоянное внедрение передовых технологий для лидерства в металлообработке и достижения лучших результатов.",
            text_uz="Metall ishlov berishda yetakchilik uchun ilg'or texnologiyalarni doimiy qabul qilish va yaxshiroq natijalar berish.",
            icon="Lightbulb",
        ),
        AboutMission(
            title_en="Reliability",
            title_ru="Надёжность",
            title_uz="Ishonchlilik",
            text_en="Delivering on every commitment with consistent results and on-time delivery that our clients can count on.",
            text_ru="Выполнение каждого обязательства со стабильными результатами и своевременной доставкой.",
            text_uz="Har bir majburiyatni mijozlarimiz ishonishi mumkin bo'lgan izchil natijalar va o'z vaqtida yetkazib berish bilan bajarish.",
            icon="CheckCircle",
        ),
    ]
    db.add_all(missions)
    print("  → About missions seeded")


def _seed_about_journey(db):
    if db.query(AboutJourney).count() > 0:
        return
    journeys = [
        AboutJourney(
            title_en="Company Founded",
            title_ru="Основание компании",
            title_uz="Kompaniya tashkil etilgan",
            description_en="Ironex was established with a vision to deliver premium metal processing services.",
            description_ru="Ironex была основана с целью предоставления услуг металлообработки премиум-класса.",
            description_uz="Ironex premium metall ishlov berish xizmatlarini taqdim etish maqsadida tashkil etilgan.",
            year=2013,
        ),
        AboutJourney(
            title_en="Machines with T1 and Z2 grooves",
            title_ru="Станки с пазами T1 и Z2",
            title_uz="T1 va Z2 pazli dastgohlar",
            description_en="11 and 22 custom profiled metal processing machines were bought from China.",
            description_ru="11 и 22 профильных станка были куплены из Китая.",
            description_uz="11 va 22 ta maxsus profilli metall ishlov berish dastgohlari Xitoydan sotib olindi.",
            year=2015,
        ),
        AboutJourney(
            title_en="X1 and S7 groove machines",
            title_ru="Станки X1 и S7",
            title_uz="X1 va S7 pazli dastgohlar",
            description_en="A new building was constructed, machines for profiling Z5, X5, and T7 groove configurations were imported from Europe.",
            description_ru="Новое здание было построено, станки для профилирования Z5, X5, T7 были импортированы из Европы.",
            description_uz="Yangi bino qurildi va shu yili Yevropadan profillash dastgohlari import qilindi.",
            year=2017,
        ),
        AboutJourney(
            title_en="Metal bending and cutting machines",
            title_ru="Гибочные и резательные станки",
            title_uz="Metall egish va kesish dastgohlari",
            description_en="Metal processing cutting machines for heavy products were imported from the Turkish company Baykal.",
            description_ru="Тяжёлые металлообрабатывающие станки были импортированы из Турции компании Baykal.",
            description_uz="Og'ir mahsulotlar uchun metall ishlov berish dastgohlari Turkiya Baykal kompaniyasidan import qilindi.",
            year=2019,
        ),
        AboutJourney(
            title_en="Machines for Non-Standard Shapes",
            title_ru="Станки для нестандартных форм",
            title_uz="Nostandart shakllar berish dastgohlari",
            description_en="A machine was imported from the German company Weinbrenner which can shape metal into any non-standard shape.",
            description_ru="Станок был импортирован из немецкой компании Weinbrenner для придания нестандартных форм.",
            description_uz="Germaniya Weinbrenner kompaniyasidan nostandart shakllar berish uchun dastgoh import qilindi.",
            year=2022,
        ),
    ]
    db.add_all(journeys)
    print("  → About journey seeded")


def _seed_about_values(db):
    if db.query(AboutValue).count() > 0:
        return
    values = [
        AboutValue(
            icon="Target",
            title_en="Precision",
            title_ru="Точность",
            title_uz="Aniqlik",
            description_en="Best precision in metal cutting, welding, and processing.",
            description_ru="Лучшая точность в резке и обработке металла.",
            description_uz="Metall kesish, payvandlash va ishlov berishda eng yaxshi aniqlik.",
        ),
        AboutValue(
            icon="Shield",
            title_en="Quality",
            title_ru="Качество",
            title_uz="Sifat",
            description_en="Rigorous standards ensuring excellence in every project.",
            description_ru="Строгие стандарты качества в каждом проекте.",
            description_uz="Har bir loyihada mukammallikni ta'minlaydigan qat'iy standartlar.",
        ),
        AboutValue(
            icon="Users",
            title_en="Partnership",
            title_ru="Партнёрство",
            title_uz="Hamkorlik",
            description_en="Building lasting relationships through trust and reliability.",
            description_ru="Долгосрочные отношения через доверие.",
            description_uz="Ishonch orqali uzoq muddatli hamkorlik.",
        ),
        AboutValue(
            icon="TrendingUp",
            title_en="Innovation",
            title_ru="Инновации",
            title_uz="Innovatsiya",
            description_en="Continuous development through modern technologies.",
            description_ru="Постоянное развитие через современные технологии.",
            description_uz="Zamonaviy texnologiyalar orqali doimiy rivojlanish.",
        ),
    ]
    db.add_all(values)
    print("  → About values seeded")


def _seed_processes(db):
    if db.query(Process).count() > 0:
        return
    processes = [
        Process(
            step=1,
            title_en="Consultation",
            title_ru="Консультация",
            title_uz="Konsultatsiya",
            description_en="We discuss your requirements and provide expert recommendations for your project.",
            description_ru="Мы обсуждаем ваши требования и предоставляем экспертные рекомендации.",
            description_uz="Biz sizning talablaringizni muhokama qilamiz va loyihangiz uchun ekspert tavsiyalar beramiz.",
        ),
        Process(
            step=2,
            title_en="Design & Planning",
            title_ru="Проектирование",
            title_uz="Dizayn va rejalashtirish",
            description_en="Our engineers design the optimal solution and prepare detailed technical documentation.",
            description_ru="Наши инженеры проектируют оптимальное решение и готовят техническую документацию.",
            description_uz="Muhandislarimiz optimal yechim ishlab chiqadi va batafsil texnik hujjatlarni tayyorlaydi.",
        ),
        Process(
            step=3,
            title_en="Production",
            title_ru="Производство",
            title_uz="Ishlab chiqarish",
            description_en="Precision manufacturing using our state-of-the-art CNC equipment and skilled workforce.",
            description_ru="Точное производство с использованием современного ЧПУ-оборудования.",
            description_uz="Zamonaviy CNC uskunalarimiz va malakali ishchilar yordamida aniq ishlab chiqarish.",
        ),
        Process(
            step=4,
            title_en="Quality Control",
            title_ru="Контроль качества",
            title_uz="Sifat nazorati",
            description_en="Rigorous inspection at every stage to ensure every product meets our ISO standards.",
            description_ru="Строгий контроль на каждом этапе для обеспечения соответствия ISO.",
            description_uz="ISO standartlarimizga mos kelishini ta'minlash uchun har bir bosqichda qat'iy tekshiruv.",
        ),
        Process(
            step=5,
            title_en="Delivery",
            title_ru="Доставка",
            title_uz="Yetkazib berish",
            description_en="On-time delivery with careful packaging and full logistics support.",
            description_ru="Своевременная доставка с тщательной упаковкой и логистической поддержкой.",
            description_uz="Ehtiyotkor qadoqlash va to'liq logistika qo'llab-quvvatlash bilan o'z vaqtida yetkazib berish.",
        ),
    ]
    db.add_all(processes)
    print("  → Processes seeded")


def _seed_stats(db):
    if db.query(Stat).count() > 0:
        return
    stats = [
        Stat(
            value="10+",
            title_en="Years Experience",
            title_ru="Лет опыта",
            title_uz="Yillik tajriba",
            description_en="Over a decade of metal processing expertise.",
            description_ru="Более десяти лет экспертизы в металлообработке.",
            description_uz="O'n yildan ortiq metall ishlov berish bo'yicha tajriba.",
        ),
        Stat(
            value="3500+",
            title_en="Projects Completed",
            title_ru="Проектов завершено",
            title_uz="Tugallangan loyihalar",
            description_en="Successfully delivered thousands of projects on time.",
            description_ru="Успешно завершены тысячи проектов в срок.",
            description_uz="Minglab loyihalar o'z vaqtida muvaffaqiyatli yetkazib berildi.",
        ),
        Stat(
            value="98%",
            title_en="Client Satisfaction",
            title_ru="Довольных клиентов",
            title_uz="Mijozlar qoniqishi",
            description_en="Our clients consistently rate us highly for quality and service.",
            description_ru="Наши клиенты неизменно высоко оценивают нас за качество и сервис.",
            description_uz="Mijozlarimiz sifat va xizmat uchun bizni doimiy ravishda yuqori baholaydi.",
        ),
        Stat(
            value="20+",
            title_en="Team Members",
            title_ru="Членов команды",
            title_uz="Jamoa a'zolari",
            description_en="A dedicated team of skilled professionals committed to excellence.",
            description_ru="Преданная команда квалифицированных специалистов.",
            description_uz="Mukammallikka bag'ishlangan malakali mutaxassislardan iborat sodiq jamoa.",
        ),
    ]
    db.add_all(stats)
    print("  → Stats seeded")


def _seed_benefits(db):
    if db.query(Benefit).count() > 0:
        return
    benefits = [
        Benefit(
            icon="DollarSign",
            title_en="Competitive Salary",
            title_ru="Конкурентная зарплата",
            title_uz="Raqobatbardosh maosh",
            description_en="We offer market-competitive compensation packages with performance bonuses.",
            description_ru="Мы предлагаем конкурентоспособные пакеты вознаграждения с бонусами.",
            description_uz="Biz ishlash mukofotlari bilan bozorda raqobatbardosh to'lov paketlarini taklif etamiz.",
        ),
        Benefit(
            icon="Heart",
            title_en="Health Insurance",
            title_ru="Медицинская страховка",
            title_uz="Sog'liqni saqlash sug'urtasi",
            description_en="Comprehensive health coverage for you and your family.",
            description_ru="Комплексное медицинское покрытие для вас и вашей семьи.",
            description_uz="Siz va oilangiz uchun keng qamrovli sog'liqni saqlash sug'urtasi.",
        ),
        Benefit(
            icon="BookOpen",
            title_en="Career Development",
            title_ru="Карьерное развитие",
            title_uz="Martaba rivojlanishi",
            description_en="Opportunities for continuous learning, training, and professional growth.",
            description_ru="Возможности для непрерывного обучения и профессионального роста.",
            description_uz="Doimiy o'rganish, o'qitish va professional o'sish imkoniyatlari.",
        ),
        Benefit(
            icon="Coffee",
            title_en="Work-Life Balance",
            title_ru="Баланс работы и жизни",
            title_uz="Ish-hayot muvozanati",
            description_en="Flexible schedules and a supportive, collaborative work environment.",
            description_ru="Гибкий график и благоприятная рабочая среда.",
            description_uz="Moslashuvchan jadval va hamkorlik asosidagi qo'llab-quvvatlovchi ish muhiti.",
        ),
    ]
    db.add_all(benefits)
    print("  → Benefits seeded")


def _seed_home_offers(db):
    if db.query(HomeOffer).count() > 0:
        return
    offers = [
        HomeOffer(
            title_en="Laser Cutting",
            title_ru="Лазерная резка",
            title_uz="Lazer kesish",
            description_en="High-precision laser cutting for complex geometries and clean edges up to 30mm thickness.",
            description_ru="Высокоточная лазерная резка для сложных геометрий и чистых кромок до 30 мм.",
            description_uz="30mm qalinlikkacha murakkab geometriyalar va toza qirralar uchun yuqori aniqlikdagi lazer kesish.",
            image="https://images.unsplash.com/photo-1531053326607-9d349096d887?w=1080",
        ),
        HomeOffer(
            title_en="Metal Bending",
            title_ru="Гибка металла",
            title_uz="Metall egish",
            description_en="Professional CNC press brake bending with precise angle control up to 6mm steel.",
            description_ru="Профессиональная гибка на ЧПУ прессе с точным контролем угла до 6 мм стали.",
            description_uz="6mm po'latgacha aniq burchak boshqaruvi bilan professional CNC press-fren egish.",
            image="https://images.unsplash.com/photo-1629728849536-02e9fe984513?w=1080",
        ),
        HomeOffer(
            title_en="Metal Forming",
            title_ru="Формовка металла",
            title_uz="Metall shakllantirish",
            description_en="Custom metal forming and shaping to exact specifications for any industry.",
            description_ru="Нестандартная формовка металла по точным спецификациям для любой отрасли.",
            description_uz="Har qanday soha uchun aniq spesifikatsiyalarga muvofiq maxsus metall shakllantirish.",
            image="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=1080",
        ),
    ]
    db.add_all(offers)
    print("  → Home offers seeded")


if __name__ == "__main__":
    seed_all()
