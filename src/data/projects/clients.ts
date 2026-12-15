import type { Project } from '../../types';

export const clientProjects: Project[] = [
  {
    id: 'dokter-apps-unesa',
    title: 'Dokter Apps UNESA',
    category: 'Mobile',
    year: '2020',
    client: 'Universitas Negeri Surabaya',
    description:
      'Mobile app for medical students and lecturers: lecture schedules, academic information, clinical practice and portfolio tracking.',
    technologies: ['Flutter', 'Firebase'],
    details: {
      overview: [
        'A mobile app for the Faculty of Medicine at Universitas Negeri Surabaya, used by medical students and lecturers.',
        'Built with Flutter and Firebase, with real-time data sync and user authentication.',
      ],
      features: [
        'Lecture schedules',
        'Academic information',
        'Clinical practice management',
        'Student portfolio tracking',
      ],
    },
  },
  {
    id: 'meda-school-system',
    title: 'Meda School System',
    category: 'Backend',
    year: '2020',
    client: 'Twiscode, Surabaya',
    description:
      'Co-led this end-to-end school information system as the backend engineer: modular Go (Fiber) APIs for the mobile app and the back office, with Google and Apple sign-in.',
    technologies: ['Go', 'Fiber', 'OAuth', 'Modular Architecture'],
    details: {
      overview: [
        'An end-to-end Sistem Informasi Akademik Sekolah for PT. Meda School that brings school operations into one platform, delivered as a mobile app and a back office.',
        'I co-led the project as a backend engineer and was responsible for the APIs behind both front ends, the mobile app and the back office.',
        'It has role-based access for admin, teacher, student and parent, with real-time updates. The backend is Go with the Fiber framework on a modular architecture, and users can sign in with Google or Apple through OAuth.',
      ],
      features: [
        'Student data and academic records',
        'Class scheduling and attendance',
        'Grading',
        'Teacher-parent communication',
      ],
    },
  },
  {
    id: 'xendit-keyboard',
    title: 'Xendit Keyboard',
    category: 'Backend',
    year: '2020',
    client: 'Xendit, Jakarta',
    description:
      'A seller app with a built-in keyboard for sales, auto-text replies and in-app billing.',
    technologies: ['Golang', 'MongoDB'],
    details: {
      overview: [
        'A seller application with keyboard-integrated functions for sales, auto-text responses and in-app billing.',
        'Built with Golang and MongoDB, and integrated with Bank Account Validation.',
      ],
    },
  },
  {
    id: 'rmis-erp-trading',
    title: 'RMIS - ERP Trading',
    category: 'Full Stack',
    year: '2019',
    client: 'CV. Roda Mas Motor (Honda dealer), Situbondo',
    description:
      'Designed the modular architecture of an ERP for a Honda motorcycle dealership: purchasing, sales, service, inventory and accounting, with automated accounting postings.',
    technologies: ['Laravel'],
    details: {
      overview: [
        'A full-featured ERP for a Honda motorcycle dealership that joins Purchasing, Sales, Service, Inventory and Accounting in one web-based platform.',
        'I designed the modular architecture, automated the accounting postings and handled data migration.',
      ],
      features: [
        'Role-based access',
        'Audit trails',
        'Detailed reporting',
        'Automated accounting postings',
      ],
      results: [
        'Better operational efficiency',
        'Fewer manual errors',
        'Better coordination between departments',
      ],
    },
  },
  {
    id: 'lelang-investor-app',
    title: 'Lelang Investor App',
    category: 'Full Stack',
    year: '2019',
    client: 'PJB, Jakarta',
    description:
      'An auction app for investors of a power generation company, delivered within one month.',
    technologies: ['Laravel', 'jQuery'],
    details: {
      overview: [
        'An investor auction application for PJB (power generation), built with Laravel and jQuery.',
      ],
      challenges: ['Reliable auction functionality within a strict one-month timeline.'],
      results: ['On delivery day the application performed flawlessly and met all requirements as planned.'],
    },
  },
  {
    id: 'modern-store-autopos',
    title: 'Modern Store Autopos',
    category: 'Full Stack',
    year: '2018',
    client: 'Modern Store (retail), Malang',
    description:
      'A point of sale and store management system for a minimarket: products, inventory, sales, purchasing and reports.',
    technologies: ['Laravel'],
    details: {
      overview: [
        'A web-based point of sale and store management system for a retail minimarket. It brings Product Management, Inventory, Sales, Purchasing and Reporting into one platform.',
      ],
      features: [
        'Barcode scanning',
        'Real-time stock control',
        'Cashier-friendly interface',
        'Detailed sales reports',
      ],
      results: [
        'Faster operations',
        'Fewer manual errors',
        'More accurate inventory',
      ],
    },
  },
  {
    id: 'modern-store-building-autopos',
    title: 'Modern Store Building Autopos',
    category: 'Full Stack',
    year: '2018',
    client: 'Quantum Leap, Surabaya',
    description:
      'Led the project and met the client directly as full stack developer: built the back office and the REST APIs for the mobile app, so sales happen on every floor and customers pay at the cashier.',
    technologies: ['Laravel', 'REST API'],
    details: {
      overview: [
        'I was the full stack developer and led this project for Jaya Teknik Pratama, Bali, meeting the client directly. I built the back-office system and the RESTful APIs the mobile developers built on.',
        'Together they enabled sales interactions on every floor and direct customer transactions.',
        'The system also simplified the cashier process: customers settle payments without itemizing the products they bought. It synced with an existing ERP system.',
      ],
    },
  },
  {
    id: 'waru-agung-integrated-system',
    title: 'Waru Agung Integrated System',
    category: 'Full Stack',
    year: '2017 - 2018',
    client: 'CV. Waru Agung, Malang',
    description:
      'Designed from the ground up, on a modular architecture, a custom ERP for a trading company that unifies purchasing, marketing, inventory and accounting.',
    technologies: ['Laravel'],
    details: {
      overview: [
        'A custom integrated ERP that unified the Purchasing, Marketing, Inventory and Accounting modules of a trading company.',
        'I designed it from the ground up with a modular architecture, automated accounting integration, approval workflows and audit trails.',
      ],
      results: [
        'A single consistent source of data',
        'More efficient processes',
        'Fewer data discrepancies',
      ],
    },
  },
];
