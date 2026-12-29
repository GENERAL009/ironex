export type Language = 'EN' | 'RU' | 'UZ';

// This is a comprehensive translations file covering ALL pages
// Format maintained: UZ (O'zbek tili), RU (Русский язык), EN (English)

export const translations = {
  EN: {
    // Common
    brandName: 'IronEx',
    brandTagline: 'Processing Solutions',
    
    // Navbar
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      products: 'Products',
      team: 'Team',
      gallery: 'Gallery',
      careers: 'Careers',
      contact: 'Contact',
    },
    
    // ServicesPage - Detailed
    servicesPage: {
      hero: {
        badge: 'Our Services',
        title: 'Professional Metal Processing Services',
        description: 'Expert metal cutting, bending, and forming services delivering precision and quality at every stage',
      },
      services: [
        {
          title: 'Metal Cutting',
          tagline: 'Precision Cutting Services',
          description: 'State-of-the-art laser and plasma cutting technology delivering exceptional precision, clean edges, and complex geometries for any metal type.',
          features: [
            'Laser cutting up to 30mm thickness',
            'Plasma cutting for heavy materials',
            'CNC precision control',
            'Complex pattern capabilities',
            'Minimal material waste',
            'Fast turnaround times',
          ],
          specs: [
            { label: 'Tolerance', value: '±0.05mm' },
            { label: 'Max Size', value: '3000x1500mm' },
            { label: 'Materials', value: 'Steel, Aluminum, Stainless' },
          ],
        },
        {
          title: 'Metal Bending',
          tagline: 'Professional Bending Services',
          description: 'Precision metal bending and forming services using advanced CNC press brakes and equipment, handling various materials and thicknesses with consistent quality.',
          features: [
            'CNC press brake bending',
            'Up to 6mm steel thickness',
            'Complex bend sequences',
            'Precision angle control',
            'Multiple bend operations',
            'Custom tooling available',
          ],
          specs: [
            { label: 'Accuracy', value: '±0.5°' },
            { label: 'Max Length', value: '3000mm' },
            { label: 'Thickness', value: 'Up to 6mm' },
          ],
        },
        {
          title: 'Metal Forming',
          tagline: 'Expert Forming Services',
          description: 'Professional metal forming and shaping services creating custom components and complex geometries from various metal materials to exact specifications.',
          features: [
            'Sheet metal forming',
            'Roll forming services',
            'Stamping and punching',
            'Deep drawing capabilities',
            'Custom shape creation',
            'Prototype to production',
          ],
          specs: [
            { label: 'Precision', value: '±0.1mm' },
            { label: 'Materials', value: 'All metal types' },
            { label: 'Capacity', value: '500+ parts/day' },
          ],
        },
      ],
      process: {
        title: 'Our Process',
        description: 'A streamlined approach ensuring quality, efficiency, and satisfaction at every step',
        steps: [
          { title: 'Consultation', description: 'Discuss your requirements and specifications' },
          { title: 'Design', description: 'CAD modeling and technical drawings' },
          { title: 'Processing', description: 'Precision cutting, bending, and forming' },
          { title: 'Delivery', description: 'On-time delivery and quality assurance' },
        ],
      },
      cta: {
        title: 'Ready to Start Your Project?',
        description: 'Contact us today for a free consultation and quote',
        button: 'Get in Touch',
      },
      requestQuote: 'Request Quote',
    },
    
    // ProductsPage
    productsPage: {
      hero: {
        badge: 'Our Products',
        title: 'Premium Metal Products Catalog',
        description: 'Browse our extensive range of high-quality metal products and solutions',
      },
      filter: 'Filter:',
      showing: 'Showing',
      productsText: 'products',
      categories: {
        all: 'All',
        structural: 'Structural',
        automotive: 'Automotive',
        industrial: 'Industrial',
        architectural: 'Architectural',
      },
      featured: 'Featured',
      requestQuote: 'Request Quote',
      products: [
        {
          name: 'Structural Steel Beams',
          description: 'Heavy-duty I-beams and H-beams for construction applications',
          specs: ['Grade S355', '100-400mm', 'CE Certified'],
        },
        {
          name: 'Precision Cut Plates',
          description: 'Laser-cut metal plates with tolerances up to ±0.05mm',
          specs: ['Various metals', 'Custom sizes', 'High precision'],
        },
        {
          name: 'Automotive Components',
          description: 'Custom fabricated parts for automotive industry',
          specs: ['ISO/TS 16949', 'Batch production', 'Quality tested'],
        },
        {
          name: 'Decorative Panels',
          description: 'Powder-coated architectural panels in any RAL color',
          specs: ['Custom colors', 'Weather resistant', 'Modern designs'],
        },
        {
          name: 'Welded Structures',
          description: 'Complex welded assemblies for industrial applications',
          specs: ['Certified welders', 'X-ray tested', 'Custom design'],
        },
        {
          name: 'Aluminum Extrusions',
          description: 'Anodized aluminum profiles for modern architecture',
          specs: ['EN standards', 'Various finishes', 'Lightweight'],
        },
        {
          name: 'Custom Brackets',
          description: 'Heavy-duty mounting brackets and supports',
          specs: ['Load tested', 'Corrosion resistant', 'Various sizes'],
        },
        {
          name: 'Sheet Metal Parts',
          description: 'Precision formed sheet metal components',
          specs: ['CNC bending', 'Tight tolerances', 'Volume production'],
        },
      ],
      cta: {
        title: 'Need a Custom Solution?',
        description: 'Our team can design and manufacture custom products to meet your specific requirements',
        button: 'Contact Our Experts',
      },
    },
    
    // TeamPage
    teamPage: {
      hero: {
        badge: 'Our Team',
        title: 'Meet the Experts Behind Our Success',
        description: 'A dedicated team of professionals committed to delivering excellence in every project',
      },
      positions: {
        ceo: 'Chief Executive Officer',
        operations: 'Operations Director',
        technical: 'Technical Director',
        quality: 'Quality Assurance Manager',
        sales: 'Sales Director',
        production: 'Production Manager',
        engineering: 'Engineering Lead',
        customer: 'Customer Relations',
      },
      members: [
        {
          name: 'John Anderson',
          bio: '20+ years in metal processing industry, leading innovation and growth',
          achievements: ['MBA from INSEAD', 'Industry Innovation Award 2022', 'Published Author'],
        },
        {
          name: 'Sarah Mitchell',
          bio: 'Expert in lean manufacturing and process optimization',
          achievements: ['Six Sigma Black Belt', '15 years experience', 'Process Excellence Award'],
        },
        {
          name: 'Michael Chen',
          bio: 'Leading cutting-edge technology integration and R&D initiatives',
          achievements: ['PhD in Materials Science', '30+ patents', 'Innovation Award Winner'],
        },
        {
          name: 'Emma Rodriguez',
          bio: 'Ensuring excellence through rigorous quality control standards',
          achievements: ['ISO Lead Auditor', 'Quality Excellence Award', '12 years experience'],
        },
        {
          name: 'David Thompson',
          bio: 'Building strategic partnerships and driving market expansion',
          achievements: ['Top Sales Performer 2023', 'Customer Excellence Award', 'MBA in Marketing'],
        },
        {
          name: 'Lisa Wagner',
          bio: 'Optimizing production workflows for maximum efficiency',
          achievements: ['Lean Manufacturing Expert', 'Safety Excellence Award', '18 years experience'],
        },
        {
          name: 'Robert Kumar',
          bio: 'Designing innovative solutions for complex challenges',
          achievements: ['Chartered Engineer', 'Design Excellence Award', 'CAD/CAM Expert'],
        },
        {
          name: 'Anna Petrov',
          bio: 'Dedicated to exceptional client satisfaction and support',
          achievements: ['Customer Service Award', '10 years experience', 'Multilingual'],
        },
      ],
      whyChoose: {
        title: 'Why Choose Our Team?',
        description: 'Industry-leading expertise combined with a passion for innovation and excellence',
        stats: {
          experience: { value: '150+', label: 'Years Combined Experience', description: 'Decades of expertise across all aspects of metal processing' },
          professionals: { value: '50+', label: 'Certified Professionals', description: 'Highly trained team with international certifications' },
          satisfaction: { value: '98%', label: 'Client Satisfaction', description: 'Consistently exceeding expectations and building lasting relationships' },
        },
      },
      cta: {
        title: 'Join Our Growing Team',
        description: 'We\'re always looking for talented professionals to join our team',
        button: 'View Open Positions',
      },
    },
    
    // GalleryPage
    galleryPage: {
      hero: {
        badge: 'Portfolio',
        title: 'Our Work Speaks for Itself',
        description: 'Explore our portfolio of completed projects and see what our clients have to say',
      },
      images: [
        {
          title: 'Industrial Complex Installation',
          category: 'Industrial',
          description: 'Large-scale structural steel installation for manufacturing facility',
        },
        {
          title: 'Precision Metal Fabrication',
          category: 'Fabrication',
          description: 'Custom fabricated components with laser precision',
        },
        {
          title: 'Advanced Welding Projects',
          category: 'Welding',
          description: 'Expert welding services for critical applications',
        },
        {
          title: 'Steel Manufacturing Excellence',
          category: 'Manufacturing',
          description: 'High-quality steel processing and finishing',
        },
        {
          title: 'Modern Machinery Integration',
          category: 'Technology',
          description: 'State-of-the-art equipment and automation',
        },
        {
          title: 'Factory Interior Design',
          category: 'Infrastructure',
          description: 'Modern facility with optimized workflow',
        },
        {
          title: 'Product Showcase',
          category: 'Products',
          description: 'Range of finished products and components',
        },
        {
          title: 'Team Collaboration',
          category: 'Team',
          description: 'Expert team delivering excellence',
        },
      ],
      testimonials: {
        title: 'What Our Clients Say',
        description: 'Trusted by leading companies across Europe for quality and reliability',
        list: [
          {
            name: 'Michael Stevens',
            company: 'BuildCorp Industries',
            role: 'Project Manager',
            text: 'IronEx exceeded all our expectations. Their precision cutting services and attention to detail are unmatched. We\'ve partnered with them on multiple projects and they consistently deliver outstanding results.',
          },
          {
            name: 'Sarah Johnson',
            company: 'AutoTech Solutions',
            role: 'Operations Director',
            text: 'Working with IronEx has transformed our production capabilities. Their fabrication quality and on-time delivery have helped us meet critical deadlines and maintain our competitive edge.',
          },
          {
            name: 'David Martinez',
            company: 'European Construction Group',
            role: 'Senior Engineer',
            text: 'The level of professionalism and technical expertise at IronEx is exceptional. They understand our requirements and deliver solutions that exceed industry standards.',
          },
        ],
      },
      stats: {
        projects: 'Projects Completed',
        clients: 'Happy Clients',
        experience: 'Years Experience',
        success: 'Success Rate',
      },
    },
    
    // ContactPage
    contactPage: {
      hero: {
        badge: 'Get in Touch',
        title: 'Let\'s Start Your Project',
        description: 'Contact us today for a free consultation and discover how we can help bring your vision to life',
      },
      info: {
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        hours: 'Working Hours',
      },
      form: {
        title: 'Send Us a Message',
        name: 'Full Name',
        phone: 'Phone Number',
        email: 'Email Address',
        subject: 'Subject',
        message: 'Message',
        namePlaceholder: 'John Doe',
        phonePlaceholder: '+1 (555) 123-4567',
        emailPlaceholder: 'john@example.com',
        subjectPlaceholder: 'Project Inquiry',
        messagePlaceholder: 'Tell us about your project...',
        send: 'Send Message',
        sending: 'Sending...',
        success: 'Thank you for your message! We will get back to you soon.',
        error: 'Something went wrong. Please try again.',
      },
      visit: 'Visit Our Facility',
      immediate: {
        title: 'Need Immediate Assistance?',
        description: 'Our team is available to answer your questions and provide expert guidance on your metal processing needs.',
        callNow: 'Call us now:',
      },
      emergency: {
        title: '24/7 Emergency Service',
        description: 'Need urgent assistance? Our emergency team is available around the clock.',
        label: 'Emergency:',
      },
      social: {
        title: 'Connect With Us',
        description: 'Follow us on social media for updates, insights, and industry news',
      },
    },
    
    // CareersPage
    careersPage: {
      hero: {
        badge: 'Join Our Team',
        title: 'Build Your Career with IronEx',
        description: 'Be part of a dynamic team driving innovation in metal processing. We offer competitive benefits, growth opportunities, and a culture that values excellence.',
      },
      why: {
        title: 'Why Work With Us',
        description: 'Join a company that invests in your future',
        benefits: [
          {
            title: 'Competitive Salary',
            description: 'Industry-leading compensation packages with performance bonuses',
          },
          {
            title: 'Career Growth',
            description: 'Clear advancement paths and continuous learning opportunities',
          },
          {
            title: 'Health Benefits',
            description: 'Comprehensive medical, dental, and vision coverage for you and your family',
          },
          {
            title: 'Work-Life Balance',
            description: 'Flexible schedules and generous paid time off',
          },
        ],
      },
      positions: {
        title: 'Open Positions',
        description: 'Explore opportunities to join our growing team',
        apply: 'Apply Now',
        viewDetails: 'View Details',
        requirements: 'Requirements',
      },
      jobs: [
        {
          title: 'Senior Metal Fabricator',
          department: 'Production',
          location: 'Tashkent, Uzbekistan',
          type: 'Full-time',
          description: 'Experienced fabricator needed for precision metal work. Must have 5+ years experience with TIG/MIG welding and CNC operation.',
          requirements: [
            '5+ years metal fabrication experience',
            'Proficiency in TIG, MIG welding',
            'CNC machine operation skills',
            'Blueprint reading ability',
            'ISO quality standards knowledge',
          ],
        },
        {
          title: 'CNC Operator',
          department: 'Manufacturing',
          location: 'Tashkent, Uzbekistan',
          type: 'Full-time',
          description: 'Operate and maintain CNC cutting machines. Previous experience with laser/plasma cutting preferred.',
          requirements: [
            '2+ years CNC operation experience',
            'Laser/plasma cutting knowledge',
            'Technical drawing comprehension',
            'Quality control experience',
            'Safety procedures knowledge',
          ],
        },
        {
          title: 'Quality Control Inspector',
          department: 'Quality Assurance',
          location: 'Tashkent, Uzbekistan',
          type: 'Full-time',
          description: 'Ensure all products meet ISO standards. Perform inspections and maintain quality documentation.',
          requirements: [
            '3+ years QC experience',
            'ISO 9001 knowledge',
            'Measurement tools proficiency',
            'Attention to detail',
            'Documentation skills',
          ],
        },
        {
          title: 'Project Manager',
          department: 'Management',
          location: 'Tashkent, Uzbekistan',
          type: 'Full-time',
          description: 'Lead metal processing projects from concept to delivery. Coordinate teams and ensure timely completion.',
          requirements: [
            'Project management experience',
            'Metal processing knowledge',
            'Team leadership skills',
            'Client communication ability',
            'Budget management',
          ],
        },
      ],
      apply: {
        title: 'General Application',
        description: 'Don\'t see a position that fits? Send us your resume and we\'ll keep you in mind for future opportunities.',
        form: {
          name: 'Full Name',
          email: 'Email Address',
          phone: 'Phone Number',
          position: 'Position of Interest',
          resume: 'Upload Resume',
          message: 'Cover Letter / Message',
          namePlaceholder: 'John Doe',
          emailPlaceholder: 'john@example.com',
          phonePlaceholder: '+998 (90) 123-4567',
          positionPlaceholder: 'Select position or type your own',
          messagePlaceholder: 'Tell us why you want to join IronEx...',
          submit: 'Submit Application',
          success: 'Thank you for your application! We will review it and get back to you soon.',
        },
      },
    },
    
    // Home Page
    home: {
      badge: 'Professional Metal Processing Services',
      heroTitle1: 'Precision Bending,',
      heroTitle2: 'Cutting & Forming',
      heroDescription: 'Expert metal processing services specializing in precision cutting, bending, and forming solutions with unmatched quality and reliability',
      getStarted: 'Get Started',
      ourServices: 'Our Services',
      stats: {
        experience: 'Years Experience',
        projects: 'Projects Completed',
        satisfaction: 'Client Satisfaction',
        team: 'Team Members',
      },
      servicesSection: {
        badge: 'Our Services',
        title: 'What We Offer',
        description: 'Professional metal processing services including cutting, bending, and forming with precision and quality',
        learnMore: 'Learn More',
      },
      services: {
        cutting: {
          title: 'Metal Cutting',
          description: 'Advanced laser and plasma cutting services for precise cuts and clean edges on various metal types.',
        },
        fabrication: {
          title: 'Metal Bending',
          description: 'Professional metal bending and forming services using state-of-the-art CNC press brakes and equipment.',
        },
        treatment: {
          title: 'Metal Forming',
          description: 'Expert metal forming services creating complex shapes and custom metal components to specifications.',
        },
      },
      aboutSection: {
        badge: 'About IronEx',
        title: 'Expert Metal Processing Services Since 2010',
        description: 'With over 15 years of experience, we specialize in professional metal cutting, bending, and forming services. Our commitment to precision, quality, and customer satisfaction drives everything we do.',
        discoverStory: 'Discover Our Story',
        features: {
          iso: 'ISO 9001:2015 Certified',
          cnc: 'Advanced CNC Technology',
          support: '24/7 Customer Support',
          delivery: 'On-Time Delivery Guarantee',
          quality: 'Quality Inspection',
          custom: 'Custom Solutions',
        },
      },
      cta: {
        title: 'Ready to Start Your Project?',
        description: 'Get in touch with our team today and discover how we can bring your vision to life',
        contact: 'Contact Us Today',
      },
    },
    
    // About Page
    about: {
      badge: 'About IronEx',
      title: 'Excellence in Metal Cutting, Bending & Forming',
      description: 'A legacy of innovation, quality, and dedication to providing professional metal processing services',
      mission: {
        title: 'Our Mission',
        text: 'To deliver exceptional metal cutting, bending, and forming services that exceed industry standards through precision, innovation, and unwavering commitment to quality. We empower our clients\' success by providing reliable, professional metal processing solutions.',
      },
      vision: {
        title: 'Our Vision',
        text: 'To be recognized as the most trusted metal processing service provider, setting new benchmarks for excellence, precision, and customer satisfaction. We envision a future where our expert services enable businesses to achieve their manufacturing goals.',
      },
      journey: {
        title: 'Our Journey',
        description: 'A timeline of milestones that shaped IronEx into the industry leader it is today',
      },
      timeline: {
        2010: { title: 'Company Founded', description: 'Started providing professional metal processing services' },
        2013: { title: 'ISO Certification', description: 'Achieved ISO 9001:2015 quality management certification' },
        2016: { title: 'Equipment Upgrade', description: 'Invested in advanced CNC cutting and bending technology' },
        2019: { title: 'Service Expansion', description: 'Expanded capabilities in precision forming and bending' },
        2022: { title: 'Technology Advancement', description: 'Implemented automated cutting and forming systems' },
        2024: { title: 'Industry Recognition', description: 'Recognized for excellence in metal processing services' },
      },
      values: {
        title: 'Our Core Values',
        description: 'The principles that guide every decision and drive our commitment to excellence',
        precision: {
          title: 'Precision',
          description: 'Uncompromising accuracy in every cut, bend, and form',
        },
        quality: {
          title: 'Quality',
          description: 'Rigorous standards ensuring excellence in every project',
        },
        partnership: {
          title: 'Partnership',
          description: 'Building lasting relationships through trust and reliability',
        },
        innovation: {
          title: 'Innovation',
          description: 'Continuously advancing with cutting-edge technology',
        },
      },
      certifications: {
        badge: 'Certifications & Standards',
        title: 'Internationally Recognized Quality',
        description: 'Our commitment to excellence is validated by numerous international certifications and industry standards, ensuring that every project meets the highest quality benchmarks.',
        list: [
          'ISO 9001:2015 Quality Management',
          'ISO 14001:2015 Environmental Management',
          'ISO 45001:2018 Occupational Health & Safety',
          'CE Marking Compliance',
          'REACH Regulation Certified',
          'Energy Star Partner',
        ],
      },
      statsBar: {
        retention: 'Client Retention',
        team: 'Expert Team',
        experience: 'Years Experience',
        support: 'Support',
      },
      projectsCompleted: 'Projects Completed',
    },
    
    // Footer
    footer: {
      description: 'Expert metal processing company providing professional cutting, bending, and forming services since 2010.',
      quickLinks: 'Quick Links',
      contactUs: 'Contact Us',
      workingHours: 'Working Hours',
      emergency: 'Emergency services available 24/7',
      copyright: '© 2024 IronEx Processing Solutions. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookies',
      days: {
        weekdays: 'Monday - Friday:',
        saturday: 'Saturday:',
        sunday: 'Sunday:',
        closed: 'Closed',
      },
    },
  },
  
  // RUSSIAN (RU) - Русский язык
  RU: {
    // Common
    brandName: 'IronEx',
    brandTagline: 'Processing Solutions',
    
    // Navbar
    nav: {
      home: 'Главная',
      about: 'О нас',
      services: 'Услуги',
      products: 'Продукция',
      team: 'Команда',
      gallery: 'Галерея',
      careers: 'Карьера',
      contact: 'Контакты',
    },
    
    // ServicesPage - Detailed
    servicesPage: {
      hero: {
        badge: 'Наши услуги',
        title: 'Профессиональные услуги по обработке металла',
        description: 'Экспертные услуги по резке, гибке и формовке металла с точностью и качеством на каждом этапе',
      },
      services: [
        {
          title: 'Резка металла',
          tagline: 'Услуги точной резки',
          description: 'Современная лазерная и плазменная резка, обеспечивающая исключительную точность, чистые края и сложные геометрические формы для любого типа металла.',
          features: [
            'Лазерная резка до 30 мм толщины',
            'Плазменная резка для тяжелых материалов',
            'Прецизионное управление ЧПУ',
            'Возможности создания сложных рисунков',
            'Минимальные отходы материала',
            'Быстрое выполнение заказов',
          ],
          specs: [
            { label: 'Допуск', value: '±0.05мм' },
            { label: 'Макс. размер', value: '3000x1500мм' },
            { label: 'Материалы', value: 'Сталь, алюминий, нержавейка' },
          ],
        },
        {
          title: 'Гибка металла',
          tagline: 'Профессиональные услуги гибки',
          description: 'Точная гибка и формовка металла с использованием современных ЧПУ гибочных прессов и оборудования, обработка различных материалов и толщин с постоянным качеством.',
          features: [
            'Гибка на ЧПУ гибочном прессе',
            'До 6 мм толщины стали',
            'Сложные последовательности гибки',
            'Точный контроль угла',
            'Множественные операции гибки',
            'Доступен специальный инструмент',
          ],
          specs: [
            { label: 'Точность', value: '±0.5°' },
            { label: 'Макс. длина', value: '3000мм' },
            { label: 'Толщина', value: 'До 6мм' },
          ],
        },
        {
          title: 'Формовка металла',
          tagline: 'Экспертные услуги формовки',
          description: 'Профессиональная формовка и придание формы металлу, создание индивидуальных компонентов и сложных геометрий из различных металлических материалов по точным спецификациям.',
          features: [
            'Формовка листового металла',
            'Услуги вальцовки',
            'Штамповка и пробивка',
            'Возможности глубокой вытяжки',
            'Создание индивидуальных форм',
            'От прототипа до производства',
          ],
          specs: [
            { label: 'Точность', value: '±0.1мм' },
            { label: 'Материалы', value: 'Все типы металлов' },
            { label: 'Мощность', value: '500+ деталей/день' },
          ],
        },
      ],
      process: {
        title: 'Наш процесс',
        description: 'Оптимизированный подход, обеспечивающий качество, эффективность и удовлетворенность на каждом этапе',
        steps: [
          { title: 'Консультация', description: 'Обсуждение ваших требований и спецификаций' },
          { title: 'Проектирование', description: 'CAD моделирование и технические чертежи' },
          { title: 'Обработка', description: 'Точная резка, гибка и формовка' },
          { title: 'Доставка', description: 'Своевременная доставка и гарантия качества' },
        ],
      },
      cta: {
        title: 'Готовы начать свой проект?',
        description: 'Свяжитесь с нами сегодня для бесплатной консультации и расчета стоимости',
        button: 'Связаться',
      },
      requestQuote: 'Запросить цену',
    },
    
    // ProductsPage
    productsPage: {
      hero: {
        badge: 'Наша продукция',
        title: 'Каталог премиальной металлопродукции',
        description: 'Просмотрите наш обширный ассортимент высококачественной металлопродукции и решений',
      },
      filter: 'Фильтр:',
      showing: 'Показано',
      productsText: 'товаров',
      categories: {
        all: 'Все',
        structural: 'Конструкционные',
        automotive: 'Автомобильные',
        industrial: 'Промышленные',
        architectural: 'Архитектурные',
      },
      featured: 'Рекомендуемое',
      requestQuote: 'Запросить цену',
      products: [
        {
          name: 'Конструкционные стальные балки',
          description: 'Сверхпрочные двутавровые балки для строительных работ',
          specs: ['Марка S355', '100-400мм', 'CE Сертификат'],
        },
        {
          name: 'Точно вырезанные пластины',
          description: 'Металлические пластины лазерной резки с допуском до ±0.05мм',
          specs: ['Различные ��еталлы', 'Индивидуальные размеры', 'Высокая точность'],
        },
        {
          name: 'Автомобильные компоненты',
          description: 'Индивидуально изготовленные детали для автомобильной промышленности',
          specs: ['ISO/TS 16949', 'Серийное производство', 'Контроль качества'],
        },
        {
          name: 'Декоративные панели',
          description: 'Архитектурные панели с порошковым покрытием любого цвета RAL',
          specs: ['Индивидуальные цвета', 'Устойчивость к погоде', 'Современный дизайн'],
        },
        {
          name: 'Сварные конструкции',
          description: 'Сложные сварные узлы для промышленного применения',
          specs: ['Сертифицированные сварщики', 'Рентгеновский контроль', 'Индивидуальный дизайн'],
        },
        {
          name: 'Алюминиевые экструзии',
          description: 'Анодированные алюминиевые профили для современной архитектуры',
          specs: ['EN стандарты', 'Различные покрытия', 'Легкий вес'],
        },
        {
          name: 'Индивидуальные кронштейны',
          description: 'Сверхпрочные монтажные кронштейны и опоры',
          specs: ['Проверка нагрузки', 'Коррозионная стойкость', 'Различные размеры'],
        },
        {
          name: 'Детали из листового металла',
          description: 'Точно сформированные компоненты из листового металла',
          specs: ['ЧПУ гибка', 'Жесткие допуски', 'Объемное производство'],
        },
      ],
      cta: {
        title: 'Нужно индивидуальное решение?',
        description: 'Наша команда может разработать и изготовить индивидуальную продукцию в соответствии с вашими требованиями',
        button: 'Связаться с экспертами',
      },
    },
    
    // TeamPage
    teamPage: {
      hero: {
        badge: 'Наша команда',
        title: 'Познакомьтесь с экспертами нашего успеха',
        description: 'Пре��анная команда профессионалов, стремящихся к совершенству в каждом проекте',
      },
      positions: {
        ceo: 'Генеральный директор',
        operations: 'Директор по операциям',
        technical: 'Технический директор',
        quality: 'Менеджер по качеству',
        sales: 'Директор по продажам',
        production: 'Менеджер производства',
        engineering: 'Ведущий инженер',
        customer: 'Работа с клиентами',
      },
      members: [
        {
          name: 'Джон Андерсон',
          bio: '20+ лет в индустрии металлообработки, лидер инноваций и роста',
          achievements: ['MBA из INSEAD', 'Премия за инновации в отрасли 2022', 'Опубликованный автор'],
        },
        {
          name: 'Сара Митчелл',
          bio: 'Эксперт в бережливом производстве и оптимизации процессов',
          achievements: ['Черный пояс Six Sigma', '15 лет опыта', 'Премия за превосходство процессов'],
        },
        {
          name: 'Майк�� Чен',
          bio: 'Руководит интеграцией передовых технологий и R&D инициативами',
          achievements: ['PhD в материаловедении', '30+ патентов', 'Победитель премии за инновации'],
        },
        {
          name: 'Эмма Родригес',
          bio: 'Обеспечение совершенства через строгие стандарты контроля качества',
          achievements: ['Ведущий аудитор ISO', 'Премия за качество', '12 лет опыта'],
        },
        {
          name: 'Дэвид Томпсон',
          bio: 'Построение стратегических партнерств и развитие рынка',
          achievements: ['Лучший продавец 2023', 'Премия за работу с клиентами', 'MBA в маркетинге'],
        },
        {
          name: 'Лиза Вагнер',
          bio: 'Оптимизация производственных процессов для максимальной эффективности',
          achievements: ['Эксперт бережливого производства', 'Премия за безопасность', '18 лет опыта'],
        },
        {
          name: 'Роберт Кумар',
          bio: 'Разработка инновационных решений для сложных задач',
          achievements: ['Дипломированный инженер', 'Премия за дизайн', 'Эксперт CAD/CAM'],
        },
        {
          name: 'Анна Петрова',
          bio: 'Преданность исключительной удовлетворенности клиентов и поддержке',
          achievements: ['Премия за обслуживание клиентов', '10 лет опыта', 'Многоязычный'],
        },
      ],
      whyChoose: {
        title: 'Почему выбирают нашу команду?',
        description: 'Ведущий отраслевой опыт в сочетании со страстью к инновациям и совершенству',
        stats: {
          experience: { value: '150+', label: 'Лет общего опыта', description: 'Десятилетия опыта во всех аспектах обработки металла' },
          professionals: { value: '50+', label: 'Сертифицированных специалистов', description: 'Высококвалифицированная команда с международными сертификатами' },
          satisfaction: { value: '98%', label: 'Довольных клиентов', description: 'Постоянное превышение ожиданий и построение долгосрочных отношений' },
        },
      },
      cta: {
        title: 'Присоединяйтесь к нашей команде',
        description: 'Мы всегда ищем талантливых специалистов для присоединения к нашей команде',
        button: 'Открытые вакансии',
      },
    },
    
    // GalleryPage
    galleryPage: {
      hero: {
        badge: 'Портфолио',
        title: 'Наша работа говорит сама за себя',
        description: 'Изучите наше портфолио завершенных проектов и узнайте, что говорят наши клиенты',
      },
      images: [
        {
          title: 'Установка промышленного комплекса',
          category: 'Промышленность',
          description: 'Масштабная установка конструкционной стали для производственного объекта',
        },
        {
          title: 'Точная металлообработка',
          category: 'Обработка',
          description: 'Индивидуально изготовленные компоненты �� лазерной точностью',
        },
        {
          title: 'Передовые сварочные проекты',
          category: 'Сварка',
          description: 'Экспертные сварочные услуги для критических применений',
        },
        {
          title: 'Превосходство в производстве стали',
          category: 'Производство',
          description: 'Высококачественная обработка и отделка стали',
        },
        {
          title: 'Интеграция современного оборудования',
          category: 'Технологии',
          description: 'Передовое оборудование и автоматизация',
        },
        {
          title: 'Дизайн интерьера завода',
          category: 'Инфраструктура',
          description: 'Современное предприятие с оптимизированным рабочим процессом',
        },
        {
          title: 'Витрина продукции',
          category: 'Продукция',
          description: 'Ассортимент готовой продукции и компонентов',
        },
        {
          title: 'Командное сотрудничество',
          category: 'Команда',
          description: 'Экспертная команда обеспечивает превосходство',
        },
      ],
      testimonials: {
        title: 'Что говорят наши клиенты',
        description: 'Доверие ведущих компаний по всей Европе за качество и надежность',
        list: [
          {
            name: 'Майкл Стивенс',
            company: 'BuildCorp Industries',
            role: 'Менеджер проекта',
            text: 'IronEx превзошли все наши ожидания. Их услуги точной резки и внимание к деталям не имеют себе равных. Мы сотрудничали с ними в нескольких проектах, и они постоянно демонстрируют выдающиеся результаты.',
          },
          {
            name: 'Сара Джонсон',
            company: 'AutoTech Solutions',
            role: 'Директор по операциям',
            text: 'Работа с IronEx преобразила наши производственные возможности. Их качество изготовления и своевременная доставка помогли нам соблюсти критические сроки и сохранить конкурентное преимущество.',
          },
          {
            name: 'Дэвид Мартинес',
            company: 'European Construction Group',
            role: 'Старший инженер',
            text: 'Уровень профессионализма и технических знаний в IronEx исключителен. Они понимают наши требования и предоставляют решения, которые превосходят отраслевые стандарты.',
          },
        ],
      },
      stats: {
        projects: 'Проектов за��ершено',
        clients: 'Довольных клиентов',
        experience: 'Лет опыта',
        success: 'Успешность',
      },
    },
    
    // ContactPage
    contactPage: {
      hero: {
        badge: 'Связаться с нами',
        title: 'Давайте начнем ваш проект',
        description: 'Свяжитесь с нами сегодня для бесплатной консультации и узнайте, как мы можем воплотить ваше видение в жизнь',
      },
      info: {
        phone: 'Телефон',
        email: 'Эл. почта',
        address: 'Адрес',
        hours: 'Рабочие часы',
      },
      form: {
        title: 'Отправить сообщение',
        name: 'Полное имя',
        phone: 'Номер телефона',
        email: 'Адрес эл. почты',
        subject: 'Тема',
        message: 'Сообщение',
        namePlaceholder: 'Иван Иванов',
        phonePlaceholder: '+7 (555) 123-4567',
        emailPlaceholder: 'ivan@example.com',
        subjectPlaceholder: 'Запрос по проекту',
        messagePlaceholder: 'Расскажите о вашем проекте...',
        send: 'Отправить сообщение',
        sending: 'Отправляется...',
        success: 'Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.',
        error: 'Что-то пошло не так. Пожалуйста, попробуйте снова.',
      },
      visit: 'Посетите наше предприятие',
      immediate: {
        title: 'Нужна срочная помощь?',
        description: 'Наша команда готова ответить на ваши вопросы и предоставить экспертные рекомендации по обработке металла.',
        callNow: 'Позвоните нам:',
      },
      emergency: {
        title: 'Экстренная служба 24/7',
        description: 'Нужна срочная помощь? Наша команда доступна круглосуточно.',
        label: 'Экстренная связь:',
      },
      social: {
        title: 'Подписывайтесь на нас',
        description: 'Следите за новостями, идеями и отраслевыми обновлениями в социальных сетях',
      },
    },
    
    // CareersPage
    careersPage: {
      hero: {
        badge: 'Присоединяйтесь к нам',
        title: 'Постройте свою карьеру с IronEx',
        description: 'Станьте частью динамичной команды, способствующей инновациям в обработке металла. Мы предлагаем конкурентные льготы, возможности роста и культуру, которая ценит превосходство.',
      },
      why: {
        title: 'Почему работать с нами',
        description: 'Присоединяйтесь к компании, которая инвестирует в ваше будущее',
        benefits: [
          {
            title: 'Конкурентная зарплата',
            description: 'Ведущие в отрасли пакеты вознаграждений с премиями за производительность',
          },
          {
            title: 'Карьерный рост',
            description: 'Четкие пути продвижения и непрерывные возможности обучения',
          },
          {
            title: 'Медицинское страхование',
            description: 'Комплексное медицинское, стоматологическое страхование для вас и вашей семьи',
          },
          {
            title: 'Баланс работы и жизни',
            description: 'Гибкий график и щедрый оплачиваемый отпуск',
          },
        ],
      },
      positions: {
        title: 'Открытые вакансии',
        description: 'Изучите возможности присоединиться к нашей растущей команде',
        apply: 'Подать заявку',
        viewDetails: 'Подробнее',
        requirements: 'Требования',
      },
      jobs: [
        {
          title: 'Старший слесарь по металлу',
          department: 'Производство',
          location: 'Ташкент, Узбекистан',
          type: 'Полная занятость',
          description: 'Требуется опытный слесарь для точной работы с металлом. Необходим опыт 5+ лет в TIG/MIG сварке и работе на ЧПУ.',
          requirements: [
            'Опыт обработки металла 5+ лет',
            'Навыки TIG, MIG сварки',
            'Работа на ЧПУ станках',
            'Чтение чертежей',
            'Знание стандартов качества ISO',
          ],
        },
        {
          title: 'Оператор ЧПУ',
          department: 'Производство',
          location: 'Ташкент, Узбекистан',
          type: 'Полная занятость',
          description: 'Управление и обслуживание станков ЧПУ. Предпочтителен опыт лазерной/плазменной резки.',
          requirements: [
            'Опыт работы на ЧПУ 2+ года',
            'Знание лазерной/плазменной резки',
            'Понимание технических чертежей',
            'Опыт контроля качества',
            'Знание процедур безопасности',
          ],
        },
        {
          title: 'Инспектор по контролю качества',
          department: 'Обеспечение качества',
          location: 'Ташкент, Узбекистан',
          type: 'Полная занятость',
          description: 'Обеспечение соответствия всей продукции стандартам ISO. Проведение инспекций и ведение документации по качеству.',
          requirements: [
            'Опыт контроля качества 3+ года',
            'Знание ISO 9001',
            'Владение измерительными инструментами',
            'Внимание к деталям',
            'Навыки документирования',
          ],
        },
        {
          title: 'Менеджер проектов',
          department: 'Управление',
          location: 'Ташкент, Узбекистан',
          type: 'Полная занятость',
          description: 'Управление проектами обработки металла от концепции до доставки. Координация команд и обеспечение своевременного завершения.',
          requirements: [
            'Опыт управления проектами',
            'Знание обработки металла',
            'Навыки руководства командой',
            'Умение общаться с клиентами',
            'Управление бюджетом',
          ],
        },
      ],
      apply: {
        title: 'Общая заявка',
        description: 'Не видите подходящую позицию? Отправьте нам свое резюме, и мы свяжемся с вами при появлении возможностей.',
        form: {
          name: 'Полное имя',
          email: 'Адрес электронной почты',
          phone: 'Номер телефона',
          position: 'Интересующая позиция',
          resume: 'Загрузить резюме',
          message: 'Сопроводительное письмо / Сообщение',
          namePlaceholder: 'Иван Иванов',
          emailPlaceholder: 'ivan@example.com',
          phonePlaceholder: '+998 (90) 123-4567',
          positionPlaceholder: 'Выберите позицию или введите свою',
          messagePlaceholder: 'Расскажите, почему вы хотите присоединиться к IronEx...',
          submit: 'Отправить заявку',
          success: 'Спасибо за вашу заявку! Мы рассмотрим её и свяжемся с вами в ближайшее время.',
        },
      },
    },
    
    // Home Page
    home: {
      badge: 'Профессиональные услуги по обработке металла',
      heroTitle1: 'Точная гибка,',
      heroTitle2: 'резка и формовка',
      heroDescription: 'Экспертные услуги по обработке металла, специализирующиеся на точной резке, гибке и формовке с непревзойденным качеством и надежностью',
      getStarted: 'Начать',
      ourServices: 'Наши услуги',
      stats: {
        experience: 'Лет опыта',
        projects: 'Проектов завершено',
        satisfaction: 'Довольных клиентов',
        team: 'Членов команды',
      },
      servicesSection: {
        badge: 'Наши услуги',
        title: 'Что мы предлагаем',
        description: 'Комплексные решения по обработке металла на базе передовых технологий и экспертного мастерства',
        learnMore: 'Узнать больш',
      },
      services: {
        cutting: {
          title: 'Точная резка',
          description: 'Современная лазерная и плазменная резка для исключительной точности и чистых краев.',
        },
        fabrication: {
          title: 'Металлообработка',
          description: 'Индивидуальные услуги металлообработки в соответствии с вашими требованиями и спецификациями.',
        },
        treatment: {
          title: 'Обработка поверхности',
          description: 'Профессиональные отделочные услуги, включая порошковое покрытие, анодирование и специальную обработку.',
        },
      },
      aboutSection: {
        badge: 'О IronEx',
        title: 'Лидеры в обработке металла с 2010 года',
        description: 'Имея более 15 лет опыта в отрасли, IronEx зарекомендовала себя как ведущая сила в европейской металлообработке. Наша приверженность инновациям, качеству и удовлетворенности клиентов определяе�� все, что мы делаем.',
        discoverStory: 'Узнать нашу историю',
        features: {
          iso: 'Сертификат ISO 9001:2015',
          cnc: 'Передовые ЧПУ технологии',
          support: 'Поддержка 24/7',
          delivery: 'Гарантия своевременной доставки',
          quality: 'Контроль качества',
          custom: 'Индивидуальные решения',
        },
      },
      cta: {
        title: 'Готовы начать свой проект?',
        description: 'Свяжитесь с нашей командой сегодня и узнайте, как мы можем воплотить ваше видение в жизнь',
        contact: 'Связаться с нами',
      },
    },
    
    // About Page
    about: {
      badge: 'О IronEx',
      title: 'Превосходство в резке, гибке и формовке металла',
      description: 'Наследие инноваций, качества и преданности предоставлению профессиональных услуг по обработке металла',
      mission: {
        title: 'Наша миссия',
        text: 'Предоставлять исключительные услуги по резке, гибке и формовке металла, превосходящие отраслевые стандарты через точность, инновации и неизменную приверженность качеству. Мы обеспечиваем успех наших клиентов, предоставляя надежные, профессиональные решения по обработке металла.',
      },
      vision: {
        title: 'Наше видение',
        text: 'Быть признанными самым надежным поставщиком услуг по обработке металла, устанавливая новые стандарты совершенства, точности и удовлетворенности клиентов. Мы представляем будущее, в котором наши экспертные услуги помогают предприятиям достигать производственных целей.',
      },
      journey: {
        title: 'Наш путь',
        description: 'Хронология вех, которые сформировали IronEx в отраслевого лидера',
      },
      timeline: {
        2010: { title: 'Основание компании', description: 'Начали предоставлять профессиональные услуги по обработке металла' },
        2013: { title: 'ISO Сертификация', description: 'Получили сертификат управления качеством ISO 9001:2015' },
        2016: { title: 'Модернизация оборудования', description: 'Инвестировали в передовые технологии ЧПУ резки и гибки' },
        2019: { title: 'Расширение услуг', description: 'Расширили возможности точной формовки и гибки' },
        2022: { title: 'Технологический прогресс', description: 'Внедрили автоматизированные системы резки и формовки' },
        2024: { title: 'Отраслевое признание', description: 'Признаны за превосходство в услугах обработки металла' },
      },
      values: {
        title: 'Наши основные ценности',
        description: 'Принципы, которые направляют каждое решение и способствуют нашей приверженности совершенству',
        precision: {
          title: 'Точность',
          description: 'Бескомпромиссная точность в каждой резке, гибке и формовке',
        },
        quality: {
          title: 'Качество',
          description: 'Строгие стандарты, обеспечивающие совершенство в каждом проекте',
        },
        partnership: {
          title: 'Партнерство',
          description: 'Построение долгосрочных отношений через доверие и надежность',
        },
        innovation: {
          title: 'Инновации',
          description: 'Постоянное развитие с передовыми технологиями',
        },
      },
      certifications: {
        badge: 'Сертификаты и стандарты',
        title: 'Международно признанное качество',
        description: 'Наша приверженность совершенству подтверждена многочисленными международными сертификатами и отраслевыми стандартами, обеспечивая соответствие каждого проекта высочайшим стандартам качества.',
        list: [
          'ISO 9001:2015 Управление качеством',
          'ISO 14001:2015 Экологический менеджмент',
          'ISO 45001:2018 Охрана труда и техника безопасности',
          'Соответствие маркировке CE',
          'Сертификация REACH',
          'Партнер Energy Star',
        ],
      },
      statsBar: {
        retention: 'Удержание клиентов',
        team: 'Экспертная команда',
        experience: 'Лет опыта',
        support: 'Поддержка',
      },
      projectsCompleted: 'Проектов завершено',
    },
    
    // Footer
    footer: {
      description: 'Экспертная компания по обработке металла, предоставляющая профессиональные услуги резки, гибки и формовки металла с 2010 года.',
      quickLinks: 'Быстрые ссылки',
      contactUs: 'Связаться с нами',
      workingHours: 'Рабочие часы',
      emergency: 'Экстренные услуги доступны 24/7',
      copyright: '© 2024 IronEx Processing Solutions. Все права защищены.',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
      cookies: 'Cookies',
      days: {
        weekdays: 'Понедельник - Пятница:',
        saturday: 'Суббота:',
        sunday: 'Воскресенье:',
        closed: 'Закрыто',
      },
    },
  },
  
  // UZBEK (UZ) - O'zbek tili
  UZ: {
    // Common
    brandName: 'IronEx',
    brandTagline: 'Processing Solutions',
    
    // Navbar
    nav: {
      home: 'Bosh sahifa',
      about: 'Biz haqimizda',
      services: 'Xizmatlar',
      products: 'Mahsulotlar',
      team: 'Jamoa',
      gallery: 'Galereya',
      careers: 'Vakansiyalar',
      contact: 'Aloqa',
    },
    
    // ServicesPage - Detailed
    servicesPage: {
      hero: {
        badge: 'Xizmatlarimiz',
        title: 'Professional metall ishlov berish xizmatlari',
        description: 'Har bir bosqichda aniqlik va sifatni ta\'minlaydigan ekspert metall kesish, bukish va shakillantirish xizmatlari',
      },
      services: [
        {
          title: 'Metall kesish',
          tagline: 'Aniq kesish xizmatlari',
          description: 'Har qanday metall turi uchun mukammal aniqlik, toza qirralar va murakkab geometriyani ta\'minlaydigan zamonaviy lazer va plazma kesish texnologiyasi.',
          features: [
            'Lazer kesish 30mm qalinlikkacha',
            'Og\'ir materiallar uchun plazma kesish',
            'CNC aniq boshqaruv',
            'Murakkab naqshlar imkoniyatlari',
            'Minimal material isrofi',
            'Tez bajarilish vaqti',
          ],
          specs: [
            { label: 'Bardoshlik', value: '±0.05mm' },
            { label: 'Maks o\'lcham', value: '3000x1500mm' },
            { label: 'Materiallar', value: 'Po\'lat, alyuminiy, zanglamaydigan' },
          ],
        },
        {
          title: 'Metall bukish',
          tagline: 'Professional bukish xizmatlari',
          description: 'Ilg\'or CNC press tormozlar va uskunalar yordamida turli materiallar va qalinliklarni izchil sifat bilan ishlov beruvchi aniq metall bukish va shakillantirish xizmatlari.',
          features: [
            'CNC press tormoz bukish',
            '6mm po\'lat qalinlikkacha',
            'Murakkab bukish ketma-ketliklari',
            'Aniq burchak nazorati',
            'Ko\'p marta bukish operatsiyalari',
            'Maxsus asboblar mavjud',
          ],
          specs: [
            { label: 'Aniqlik', value: '±0.5°' },
            { label: 'Maks uzunlik', value: '3000mm' },
            { label: 'Qalinlik', value: '6mm gacha' },
          ],
        },
        {
          title: 'Metall shakillantirish',
          tagline: 'Ekspert shakillantirish xizmatlari',
          description: 'Turli metall materiallardan aniq spetsifikatsiyalarga muvofiq maxsus komponentlar va murakkab geometriyalarni yaratuvchi professional metall shakillantirish va shaklga solish xizmatlari.',
          features: [
            'List metalni shakillantirish',
            'Rulon shakillantirish xizmatlari',
            'Shtamplash va teshish',
            'Chuqur tortish imkoniyatlari',
            'Maxsus shakl yaratish',
            'Prototipdan ishlab chiqarishga',
          ],
          specs: [
            { label: 'Aniqlik', value: '±0.1mm' },
            { label: 'Materiallar', value: 'Barcha metall turlari' },
            { label: 'Quvvat', value: '500+ qism/kun' },
          ],
        },
      ],
      process: {
        title: 'Bizning jarayonimiz',
        description: 'Har bir bosqichda sifat, samaradorlik va qoniqishni ta\'minlaydigan soddalashtirilgan yondashuv',
        steps: [
          { title: 'Maslahat', description: 'Talablar va spetsifikatsiyalaringizni muhokama qilish' },
          { title: 'Loyihalash', description: 'CAD modellashtirish va texnik chizmalar' },
          { title: 'Ishlov berish', description: 'Aniq kesish, bukish va shakillantirish' },
          { title: 'Yetkazib berish', description: 'O\'z vaqtida yetkazib berish va sifat kafolati' },
        ],
      },
      cta: {
        title: 'Loyihangizni boshlashga tayyormisiz?',
        description: 'Bugun bepul maslahat va narx uchun biz bilan bog\'laning',
        button: 'Bog\'lanish',
      },
      requestQuote: 'Narx so\'rash',
    },
    
    // ProductsPage
    productsPage: {
      hero: {
        badge: 'Mahsulotlarimiz',
        title: 'Premium metall mahsulotlar katalogi',
        description: 'Yuqori sifatli metall mahsulotlari va yechimlarining keng assortimentini ko\'rib chiqing',
      },
      filter: 'Filtr:',
      showing: 'Ko\'rsatilmoqda',
      productsText: 'mahsulotlar',
      categories: {
        all: 'Hammasi',
        structural: 'Konstruksion',
        automotive: 'Avtomobil',
        industrial: 'Sanoat',
        architectural: 'Arxitektura',
      },
      featured: 'Tavsiya etilgan',
      requestQuote: 'Narx so\'rash',
      products: [
        {
          name: 'Konstruksion po\'lat to\'sinlar',
          description: 'Qurilish ishlari uchun og\'ir yuklama darajali I va H to\'sinlar',
          specs: ['S355 markasi', '100-400mm', 'CE Sertifikati'],
        },
        {
          name: 'Aniq kesilgan plastinkalar',
          description: '±0.05mm gacha bardoshlik bilan lazer kesish metall plastinkalari',
          specs: ['Turli metallar', 'Maxsus o\'lchamlar', 'Yuqori aniqlik'],
        },
        {
          name: 'Avtomobil komponentlari',
          description: 'Avtomobil sanoati uchun maxsus ishlab chiqilgan qismlar',
          specs: ['ISO/TS 16949', 'Seriyali ishlab chiqarish', 'Sifat tekshiruvi'],
        },
        {
          name: 'Dekorativ panellar',
          description: 'Har qanday RAL rangida kukun qoplangan arxitektura panellari',
          specs: ['Maxsus ranglar', 'Ob-havoga chidamli', 'Zamonaviy dizayn'],
        },
        {
          name: 'Payvandlangan konstruksiyalar',
          description: 'Sanoat dasturlari uchun murakkab payvandlangan yig\'ilishlar',
          specs: ['Sertifikatlangan payvandchilar', 'Rentgen tekshiruvi', 'Maxsus dizayn'],
        },
        {
          name: 'Alyuminiy ekstruziyalar',
          description: 'Zamonaviy arxitektura uchun anodlangan alyuminiy profillari',
          specs: ['EN standartlari', 'Turli qoplamalar', 'Yengil vazn'],
        },
        {
          name: 'Maxsus qavs',
          description: 'Og\'ir yuklama uchun o\'rnatish qavslari va tayanch',
          specs: ['Yuklama tekshiruvi', 'Korroziyaga chidamli', 'Turli o\'lchamlar'],
        },
        {
          name: 'List metall qismlari',
          description: 'Aniq shakllangan list metall komponentlari',
          specs: ['CNC egish', 'Qattiq bardoshlik', 'Hajmli ishlab chiqarish'],
        },
      ],
      cta: {
        title: 'Maxsus yechim kerakmi?',
        description: 'Bizning jamoa sizning talablaringizga mos keladigan maxsus mahsulotlarni loyihalash va ishlab chiqarishi mumkin',
        button: 'Mutaxassislar bilan bog\'laning',
      },
    },
    
    // TeamPage
    teamPage: {
      hero: {
        badge: 'Bizning jamoa',
        title: 'Muvaffaqiyatimiz ortidagi mutaxassislar bilan tanishing',
        description: 'Har bir loyihada mukammallikni ta\'minlashga sodiq mutaxassislar jamoasi',
      },
      positions: {
        ceo: 'Bosh direktor',
        operations: 'Operatsiyalar direktori',
        technical: 'Texnik direktor',
        quality: 'Sifat nazorati menejeri',
        sales: 'Sotish direktori',
        production: 'Ishlab chiqarish menejeri',
        engineering: 'Bosh muhandis',
        customer: 'Mijozlar bilan ishlash',
      },
      members: [
        {
          name: 'Jon Anderson',
          bio: 'Metall ishlov berish sohasida 20+ yillik tajriba, innovatsiya va o\'sishni boshqarish',
          achievements: ['INSEAD\'dan MBA', '2022 yil sanoat innovatsiyasi mukofoti', 'Nashr etilgan muallif'],
        },
        {
          name: 'Sara Mitchell',
          bio: 'Tejamli ishlab chiqarish va jarayonlarni optimallashtirish bo\'yicha mutaxassis',
          achievements: ['Six Sigma Qora kamar', '15 yillik tajriba', 'Jarayon mukammalligi mukofoti'],
        },
        {
          name: 'Maykl Chen',
          bio: 'Ilg\'or texnologiya integratsiyasi va R&D tashabbuslarini boshqarish',
          achievements: ['Materialshunoslikda PhD', '30+ patent', 'Innovatsiya mukofoti sohibi'],
        },
        {
          name: 'Emma Rodriges',
          bio: 'Qattiq sifat nazorati standartlari orqali mukammallikni ta\'minlash',
          achievements: ['ISO Etakchi auditor', 'Sifat mukammalligi mukofoti', '12 yillik tajriba'],
        },
        {
          name: 'Devid Tompson',
          bio: 'Strategik hamkorlik qurish va bozorni kengaytirish',
          achievements: ['2023 yil eng yaxshi sotuvchi', 'Mijozlar mukammalligi mukofoti', 'Marketingda MBA'],
        },
        {
          name: 'Liza Vagner',
          bio: 'Maksimal samaradorlik uchun ishlab chiqarish jarayonlarini optimallashtirish',
          achievements: ['Tejamli ishlab chiqarish mutaxassisi', 'Xavfsizlik mukammalligi mukofoti', '18 yillik tajriba'],
        },
        {
          name: 'Robert Kumar',
          bio: 'Murakkab muammolar uchun innovatsion yechimlarni loyihalash',
          achievements: ['Diplomli muhandis', 'Dizayn mukammalligi mukofoti', 'CAD/CAM mutaxassisi'],
        },
        {
          name: 'Anna Petrov',
          bio: 'Mijozlarning ajoyib qoniqishi va qo\'llab-quvvatlashga sodiqlik',
          achievements: ['Mijozlarga xizmat ko\'rsatish mukofoti', '10 yillik tajriba', 'Ko\'p tilli'],
        },
      ],
      whyChoose: {
        title: 'Nega bizning jamoani tanlash kerak?',
        description: 'Innovatsiya va mukammallikka ishtiyoq bilan birlashtirilgan sanoatda yetakchi tajriba',
        stats: {
          experience: { value: '150+', label: 'Yillik umumiy tajriba', description: 'Metall ishlov berishning barcha jihatlarida o\'nlab yillik tajriba' },
          professionals: { value: '50+', label: 'Sertifikatlangan mutaxassislar', description: 'Xalqaro sertifikatlarga ega yuqori malakali jamoa' },
          satisfaction: { value: '98%', label: 'Mijozlar qoniqishi', description: 'Kutilganlardan oshib ketish va uzoq muddatli munosabatlar qurish' },
        },
      },
      cta: {
        title: 'Bizning o\'sib borayotgan jamoaga qo\'shiling',
        description: 'Biz doimo iqtidorli mutaxassislarni jamoamizga qo\'shilish uchun izlaymiz',
        button: 'Ochiq vakansiyalar',
      },
    },
    
    // GalleryPage
    galleryPage: {
      hero: {
        badge: 'Portfolio',
        title: 'Ishimiz o\'zi gapiradi',
        description: 'Tugallangan loyihalar portfoliosini ko\'rib chiqing va mijozlarimiz nima deyishini bilib oling',
      },
      images: [
        {
          title: 'Sanoat majmuasi o\'rnatilishi',
          category: 'Sanoat',
          description: 'Ishlab chiqarish ob\'ekti uchun keng miqyosli konstruksion po\'lat o\'rnatilishi',
        },
        {
          title: 'Aniq metall ishlov berish',
          category: 'Ishlov berish',
          description: 'Lazer aniqligi bilan maxsus ishlab chiqilgan komponentlar',
        },
        {
          title: 'Ilg\'or payvandlash loyihalari',
          category: 'Payvandlash',
          description: 'Muhim dasturlar uchun ekspert payvandlash xizmatlari',
        },
        {
          title: 'Po\'lat ishlab chiqarish mukammalligi',
          category: 'Ishlab chiqarish',
          description: 'Yuqori sifatli po\'lat ishlov berish va tugatish',
        },
        {
          title: 'Zamonaviy uskunalar integratsiyasi',
          category: 'Texnologiya',
          description: 'Eng zamonaviy uskuna va avtomatlashtirish',
        },
        {
          title: 'Zavod ichki dizayni',
          category: 'Infratuzilma',
          description: 'Optimallashtirilgan ish jarayoniga ega zamonaviy ob\'ekt',
        },
        {
          title: 'Mahsulot ko\'rgazmasi',
          category: 'Mahsulotlar',
          description: 'Tayyor mahsulotlar va komponentlar assortimenti',
        },
        {
          title: 'Jamoa hamkorligi',
          category: 'Jamoa',
          description: 'Mukammallikni ta\'minlaydigan ekspert jamoa',
        },
      ],
      testimonials: {
        title: 'Mijozlarimiz nima deyishadi',
        description: 'Sifat va ishonchlilik uchun butun Yevropa bo\'ylab yetakchi kompaniyalar tomonidan ishonch',
        list: [
          {
            name: 'Maykl Stivens',
            company: 'BuildCorp Industries',
            role: 'Loyiha menejeri',
            text: 'IronEx bizning barcha kutilganlarimizdan oshib ketdi. Ularning aniq kesish xizmatlari va tafsilotlarga e\'tibor tengsizdir. Biz ular bilan bir nechta loyihalarda hamkorlik qildik va ular doimiy ravishda ajoyib natijalarni ko\'rsatmoqda.',
          },
          {
            name: 'Sara Jonson',
            company: 'AutoTech Solutions',
            role: 'Operatsiyalar direktori',
            text: 'IronEx bilan ishlash bizning ishlab chiqarish imkoniyatlarimizni o\'zgartirdi. Ularning ishlab chiqarish sifati va o\'z vaqtida yetkazib berish bizga muhim muddatlarni bajarish va raqobatdosh ustunligimizni saqlab qolishga yordam berdi.',
          },
          {
            name: 'Devid Martines',
            company: 'European Construction Group',
            role: 'Katta muhandis',
            text: 'IronEx\'dagi professionallik va texnik tajriba darajasi ajoyib. Ular bizning talablarimizni tushunishadi va sanoat standartlaridan oshib ketadigan yechimlarni taqdim etadilar.',
          },
        ],
      },
      stats: {
        projects: 'Tugallangan loyihalar',
        clients: 'Qoniqarli mijozlar',
        experience: 'Yillik tajriba',
        success: 'Muvaffaqiyat darajasi',
      },
    },
    
    // ContactPage
    contactPage: {
      hero: {
        badge: 'Bog\'laning',
        title: 'Keling, loyihangizni boshlaylik',
        description: 'Bugun bepul maslahat uchun biz bilan bog\'laning va biz sizning g\'oyangizni hayotga qanday tatbiq etishimiz mumkinligini bilib oling',
      },
      info: {
        phone: 'Telefon',
        email: 'Email',
        address: 'Manzil',
        hours: 'Ish vaqti',
      },
      form: {
        title: 'Xabar yuboring',
        name: 'To\'liq ism',
        phone: 'Telefon raqami',
        email: 'Email manzil',
        subject: 'Mavzu',
        message: 'Xabar',
        namePlaceholder: 'Alisher Aliyev',
        phonePlaceholder: '+998 (90) 123-4567',
        emailPlaceholder: 'alisher@example.com',
        subjectPlaceholder: 'Loyiha so\'rovi',
        messagePlaceholder: 'Loyihangiz haqida bizga ayting...',
        send: 'Xabar yuborish',
        sending: 'Yuborilmoqda...',
        success: 'Xabaringiz uchun rahmat! Tez orada siz bilan bog\'lanamiz.',
        error: 'Xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.',
      },
      visit: 'Korxonamizga tashrif buyuring',
      immediate: {
        title: 'Darhol yordam kerakmi?',
        description: 'Bizning jamoa savollaringizga javob berish va metall ishlov berish bo\'yicha mutaxassis maslahatlarini berish uchun tayyor.',
        callNow: 'Hozir qo\'ng\'iroq qiling:',
      },
      emergency: {
        title: '24/7 favqulodda xizmat',
        description: 'Shoshilinch yordam kerakmi? Bizning favqulodda jamoamiz kechayu kunduz mavjud.',
        label: 'Favqulodda:',
      },
      social: {
        title: 'Biz bilan bog\'laning',
        description: 'Yangilanishlar, tushunchalar va sanoat yangiliklarini ijtimoiy tarmoqlarda kuzatib boring',
      },
    },
    
    // CareersPage
    careersPage: {
      hero: {
        badge: 'Jamoamizga qo\'shiling',
        title: 'IronEx bilan karerangizni quring',
        description: 'Metall ishlov berishda innovatsiyalarni harakatga keltiruvchi dinamik jamoaning bir qismiga aylaning. Biz raqobatdosh imtiyozlar, o\'sish imkoniyatlari va mukammallikni qadrlaydigan madaniyatni taklif qilamiz.',
      },
      why: {
        title: 'Nima uchun biz bilan ishlash kerak',
        description: 'Kelajagingizga sarmoya kiritadigan kompaniyaga qo\'shiling',
        benefits: [
          {
            title: 'Raqobatdosh ish haqi',
            description: 'Sanoatda yetakchi kompensatsiya paketlari va samaradorlik bonuslari',
          },
          {
            title: 'Karyera o\'sishi',
            description: 'Aniq ilgarilanish yo\'llari va uzluksiz o\'rganish imkoniyatlari',
          },
          {
            title: 'Sog\'liqni saqlash imtiyozlari',
            description: 'Siz va oilangiz uchun keng qamrovli tibbiy, stomatologik sug\'urta',
          },
          {
            title: 'Ish va hayot balansi',
            description: 'Moslashuvchan jadvallar va saxovatli haq to\'lanadigan ta\'til',
          },
        ],
      },
      positions: {
        title: 'Ochiq vakansiyalar',
        description: 'O\'sib borayotgan jamoamizga qo\'shilish imkoniyatlarini o\'rganing',
        apply: 'Hozir murojaat qiling',
        viewDetails: 'Tafsilotlarni ko\'rish',
        requirements: 'Talablar',
      },
      jobs: [
        {
          title: 'Katta metall ishlov beruvchi',
          department: 'Ishlab chiqarish',
          location: 'Toshkent, O\'zbekiston',
          type: 'To\'liq stavka',
          description: 'Aniq metall ishlari uchun tajribali ishlov beruvchi kerak. TIG/MIG payvandlash va CNC bilan ishlashda 5+ yil tajriba bo\'lishi shart.',
          requirements: [
            'Metall ishlov berishda 5+ yil tajriba',
            'TIG, MIG payvandlashda malaka',
            'CNC mashinalari bilan ishlash ko\'nikmalari',
            'Chizmalarni o\'qish qobiliyati',
            'ISO sifat standartlarini bilish',
          ],
        },
        {
          title: 'CNC operatori',
          department: 'Ishlab chiqarish',
          location: 'Toshkent, O\'zbekiston',
          type: 'To\'liq stavka',
          description: 'CNC kesish mashinalarini boshqarish va ta\'mirlash. Lazer/plazma kesish tajribasi afzallik hisoblanadi.',
          requirements: [
            'CNC boshqaruvida 2+ yil tajriba',
            'Lazer/plazma kesish bilimi',
            'Texnik chizmalarni tushunish',
            'Sifat nazorati tajribasi',
            'Xavfsizlik tartib-qoidalarini bilish',
          ],
        },
        {
          title: 'Sifat nazorati inspektori',
          department: 'Sifat ta\'minoti',
          location: 'Toshkent, O\'zbekiston',
          type: 'To\'liq stavka',
          description: 'Barcha mahsulotlarning ISO standartlariga muvofiqligini ta\'minlash. Tekshiruvlarni o\'tkazish va sifat hujjatlarini yuritish.',
          requirements: [
            'Sifat nazoratida 3+ yil tajriba',
            'ISO 9001 bilimi',
            'O\'lchov asboblari bilan ishlash',
            'Detallarga e\'tibor',
            'Hujjatlashtirish ko\'nikmalari',
          ],
        },
        {
          title: 'Loyiha menejeri',
          department: 'Boshqaruv',
          location: 'Toshkent, O\'zbekiston',
          type: 'To\'liq stavka',
          description: 'Metall ishlov berish loyihalarini kontseptsiyadan yetkazib berishgacha boshqarish. Jamoalarni muvofiqlashtirish va o\'z vaqtida tugatishni ta\'minlash.',
          requirements: [
            'Loyiha boshqaruvi tajribasi',
            'Metall ishlov berish bilimi',
            'Jamoa boshqaruv ko\'nikmalari',
            'Mijozlar bilan muloqot qobiliyati',
            'Byudjet boshqaruvi',
          ],
        },
      ],
      apply: {
        title: 'Umumiy ariza',
        description: 'Mos pozitsiyani ko\'rmayapsizmi? Bizga rezyumeingizni yuboring va biz kelajakdagi imkoniyatlar uchun sizni eslab qolamiz.',
        form: {
          name: 'To\'liq ism',
          email: 'Elektron pochta manzili',
          phone: 'Telefon raqami',
          position: 'Qiziqtirgan lavozim',
          resume: 'Rezyume yuklash',
          message: 'Qo\'shimcha xat / Xabar',
          namePlaceholder: 'Alisher Aliyev',
          emailPlaceholder: 'alisher@example.com',
          phonePlaceholder: '+998 (90) 123-4567',
          positionPlaceholder: 'Lavozimni tanlang yoki o\'zingiznikini kiriting',
          messagePlaceholder: 'Nima uchun IronEx\'ga qo\'shilmoqchi ekanligingizni ayting...',
          submit: 'Arizani yuborish',
          success: 'Arizangiz uchun rahmat! Biz uni ko\'rib chiqamiz va tez orada siz bilan bog\'lanamiz.',
        },
      },
    },
    
    // Home Page
    home: {
      badge: 'Professional metall ishlov berish xizmatlari',
      heroTitle1: 'Aniq bukish,',
      heroTitle2: 'kesish va shakillantirish',
      heroDescription: 'Tengsiz sifat va ishonchlilik bilan aniq kesish, bukish va shakillantirish yechimlarida ixtisoslashgan ekspert metall ishlov berish xizmatlari',
      getStarted: 'Boshlash',
      ourServices: 'Xizmatlarimiz',
      stats: {
        experience: 'Yillik tajriba',
        projects: 'Tugallangan loyihalar',
        satisfaction: 'Mijozlar qoniqishi',
        team: 'Jamoa a\'zolari',
      },
      servicesSection: {
        badge: 'Xizmatlarimiz',
        title: 'Biz nima taklif qilamiz',
        description: 'Aniqlik va sifat bilan kesish, bukish va shakillantirishni o\'z ichiga olgan professional metall ishlov berish xizmatlari',
        learnMore: 'Batafsil',
      },
      services: {
        cutting: {
          title: 'Metall kesish',
          description: 'Turli xil metall turlari uchun aniq kesishlar va toza qirralar uchun ilg\'or lazer va plazma kesish xizmatlari.',
        },
        fabrication: {
          title: 'Metall bukish',
          description: 'Zamonaviy CNC press tormozlar va uskunalar yordamida professional metall bukish va shakillantirish xizmatlari.',
        },
        treatment: {
          title: 'Metall shakillantirish',
          description: 'Spetsifikatsiyalarga muvofiq murakkab shakllar va maxsus metall komponentlarini yaratuvchi ekspert metall shakillantirish xizmatlari.',
        },
      },
      aboutSection: {
        badge: 'IronEx haqida',
        title: '2010 yildan beri ekspert metall ishlov berish xizmatlari',
        description: '15 yildan ortiq tajribaga ega bo\'lib, biz professional metall kesish, bukish va shakillantirish xizmatlarida ixtisoslashganmiz. Aniqlik, sifat va mijozlar qoniqishiga sodiqligimiz biz qiladigan hamma narsani boshqaradi.',
        discoverStory: 'Bizning hikoyamiz',
        features: {
          iso: 'ISO 9001:2015 sertifikatlangan',
          cnc: 'Ilg\'or CNC texnologiyasi',
          support: '24/7 mijozlarni qo\'llab-quvvatlash',
          delivery: 'O\'z vaqtida yetkazib berish kafolati',
          quality: 'Sifat nazorati',
          custom: 'Maxsus yechimlar',
        },
      },
      cta: {
        title: 'Loyihangizni boshlashga tayyormisiz?',
        description: 'Bugun bizning jamoa bilan bog\'laning va biz sizning g\'oyangizni hayotga qanday tatbiq etishimiz mumkinligini bilib oling',
        contact: 'Bugun biz bilan bog\'laning',
      },
    },
    
    // About Page
    about: {
      badge: 'IronEx haqida',
      title: 'Metall kesish, bukish va shakillantirishda mukammallik',
      description: 'Innovatsiya, sifat va professional metall ishlov berish xizmatlarini taqdim etishga sodiqlik merosi',
      mission: {
        title: 'Bizning missiyamiz',
        text: 'Aniqlik, innovatsiya va sifatga bo\'lgan qat\'iy sodiqlik orqali sanoat standartlaridan oshib ketadigan ajoyib metall kesish, bukish va shakillantirish xizmatlarini taqdim etish. Biz mijozlarimizning muvaffaqiyatini ishonchli, professional metall ishlov berish yechimlari bilan ta\'minlaymiz.',
      },
      vision: {
        title: 'Bizning qarashimiz',
        text: 'Eng ishonchli metall ishlov berish xizmati provayderi sifatida tan olinish, mukammallik, aniqlik va mijozlar qoniqishi uchun yangi standartlarni belgilash. Biz ekspert xizmatlarimiz korxonalarga ishlab chiqarish maqsadlariga erishishga yordam beradigan kelajakni tasavvur qilamiz.',
      },
      journey: {
        title: 'Bizning yo\'limiz',
        description: 'IronEx\'ni sanoat yetakchisiga aylantirgan muhim bosqichlarning xronologiyasi',
      },
      timeline: {
        2010: { title: 'Kompaniya tashkil topdi', description: 'Professional metall ishlov berish xizmatlarini taqdim etishni boshladi' },
        2013: { title: 'ISO Sertifikati', description: 'ISO 9001:2015 sifat boshqaruvi sertifikatini oldi' },
        2016: { title: 'Uskunalar yangilandi', description: 'Ilg\'or CNC kesish va bukish texnologiyasiga sarmoya kiritildi' },
        2019: { title: 'Xizmat kengayishi', description: 'Aniq shakillantirish va bukish imkoniyatlari kengaytirildi' },
        2022: { title: 'Texnologiya taraqqiyoti', description: 'Avtomatlashtirilgan kesish va shakillantirish tizimlari joriy qilindi' },
        2024: { title: 'Sanoat e\'tirofi', description: 'Metall ishlov berish xizmatlarida mukammallik uchun tan olindi' },
      },
      values: {
        title: 'Bizning asosiy qadriyatlarimiz',
        description: 'Har bir qarorni boshqaradigan va mukammallikka sodiqligimizni ta\'minlaydigan tamoyillar',
        precision: {
          title: 'Aniqlik',
          description: 'Har bir kesish, bukish va shakillantirishda murosasiz aniqlik',
        },
        quality: {
          title: 'Sifat',
          description: 'Har bir loyihada mukammallikni ta\'minlaydigan qat\'iy standartlar',
        },
        partnership: {
          title: 'Hamkorlik',
          description: 'Ishonch va ishonchlilik orqali uzoq muddatli munosabatlar qurish',
        },
        innovation: {
          title: 'Innovatsiya',
          description: 'Ilg\'or texnologiya bilan doimiy rivojlanish',
        },
      },
      certifications: {
        badge: 'Sertifikatlar va standartlar',
        title: 'Xalqaro tan olingan sifat',
        description: 'Mukammallikka sodiqligimiz ko\'plab xalqaro sertifikatlar va sanoat standartlari bilan tasdiqlanadi, har bir loyiha eng yuqori sifat standartlariga mos kelishini ta\'minlaydi.',
        list: [
          'ISO 9001:2015 Sifat boshqaruvi',
          'ISO 14001:2015 Ekologik boshqaruv',
          'ISO 45001:2018 Mehnat xavfsizligi va sog\'ligi',
          'CE markalash muvofiqligiga rioya qilish',
          'REACH qoidalariga sertifikatlangan',
          'Energy Star hamkor',
        ],
      },
      statsBar: {
        retention: 'Mijozlarni saqlash',
        team: 'Mutaxassis jamoa',
        experience: 'Yillik tajriba',
        support: 'Qo\'llab-quvvatlash',
      },
      projectsCompleted: 'Tugallangan loyihalar',
    },
    
    // Footer
    footer: {
      description: '2010 yildan beri professional metall kesish, bukish va shakillantirish xizmatlarini taqdim etadigan mutaxassis metall ishlov berish kompaniyasi.',
      quickLinks: 'Tezkor havolalar',
      contactUs: 'Biz bilan bog\'laning',
      workingHours: 'Ish vaqti',
      emergency: 'Favqulodda xizmatlar 24/7 mavjud',
      copyright: '© 2024 IronEx Processing Solutions. Barcha huquqlar himoyalangan.',
      privacy: 'Maxfiylik siyosati',
      terms: 'Foydalanish shartlari',
      cookies: 'Cookies',
      days: {
        weekdays: 'Dushanba - Juma:',
        saturday: 'Shanba:',
        sunday: 'Yakshanba:',
        closed: 'Yopiq',
      },
    },
  },
};

export function getTranslation(language: Language) {
  return translations[language];
}
