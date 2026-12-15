import type { Project } from '../../types';

const client = 'Amartha, Jakarta';

export const amarthaProjects: Project[] = [
  {
    id: 'entity-based-survey-segregation',
    title: 'Entity-Based Survey Segregation',
    category: 'Backend',
    year: '2026',
    client,
    description:
      'Separates surveys by company entity, so each subsidiary and product is tracked, monitored and reported on its own.',
    technologies: ['Go', 'Kafka', 'Redis', 'PostgreSQL', 'Unleash'],
    details: {
      overview: [
        'Every survey now carries the company entity it belongs to. That makes tracking, monitoring and reporting accurate across subsidiaries and products.',
        'I extended the work with an entity-to-entity migration pipeline that checks each entity\'s prerequisites before every move, and a backfill process that corrects existing data.',
      ],
      challenges: [
        'Entity data comes from several upstream sources and is only read right before the final process.',
        'Each source had to map every survey to the correct entity.',
      ],
      features: [
        'Standardized handling for every entity source',
        'Migration pipeline with prerequisite checks',
        'Backfill for existing data',
      ],
    },
  },
  {
    id: 'ops-report-customer-reporting',
    title: 'Ops Report (Customer Reporting)',
    category: 'Backend',
    year: '2026',
    client,
    description:
      'Dashboard blocks that help operations teams hit disbursement targets, such as potential disbursement.',
    technologies: ['Go', 'Elasticsearch'],
    details: {
      overview: [
        'A customer reporting feature that helps operations teams reach disbursement targets through dashboard blocks such as potential disbursement.',
        'I contributed by extending the customer data, which already held loan information, with the survey data from Lending attached to each customer record.',
      ],
    },
  },
  {
    id: 'telkomsel-smartpay-paylater',
    title: 'Telkomsel SmartPay Paylater',
    category: 'Backend',
    year: '2025',
    client,
    description:
      'Built the tiered pricing engine and contributed to the agreement and payment flows of the Telkomsel paylater product, on Go microservices with clean architecture.',
    technologies: ['Go', 'Kafka', 'Redis', 'PostgreSQL', 'Echo', 'Iris', 'Microservices', 'Clean Architecture'],
    details: {
      overview: [
        'I built the tiered pricing engine for the paylater product Amartha runs in partnership with Telkomsel, and contributed to its agreement (akad) and payment flows.',
        'I also moved the product\'s independent survey into the centralized survey service, so every survey keeps a single entry point.',
        'The services are Go microservices on clean architecture (Echo and Iris), storing data in PostgreSQL and caching in Redis. Once a loan is created, its data is published to Kafka, and the partner is integrated over REST APIs.',
      ],
    },
  },
  {
    id: 'partnership-loan-platform',
    title: 'Partnership Loan Platform',
    category: 'Backend',
    year: '2025',
    client,
    description:
      'Co-designed and built from the ground up a multi-partner loan platform on clean, modular architecture, with a GCS, Pub/Sub and Kafka pipeline replacing manual file uploads.',
    technologies: ['Go', 'Kafka', 'PostgreSQL', 'Google Cloud Storage', 'Pub/Sub', 'Clean Architecture'],
    details: {
      overview: [
        'I co-designed and built a multi-partner loan platform from the ground up, integrated with the existing system.',
        'Partners drop their files into Google Cloud Storage. Each new file raises a Pub/Sub event, a Go consumer transforms and logs the data, then publishes it to Kafka so the existing loan process continues unchanged.',
        'The Go code follows clean and modular architecture.',
      ],
      challenges: [
        'Loans and payments went through manual file uploads.',
        'The old flow supported only one partner.',
      ],
      results: [
        'Multiple partners on one platform',
        'Each partner has its own configuration and product set',
      ],
    },
  },
  {
    id: 'home-visit',
    title: 'Home Visit',
    category: 'Backend',
    year: '2023',
    client,
    description:
      'Built a Go scheduler with Firebase push notifications that sends Business Partners to borrowers with upcoming due dates, to improve on-time repayment.',
    technologies: ['Go', 'Firebase'],
    details: {
      overview: [
        'I built a feature that schedules Business Partners (BP) to visit borrowers (mitra) whose payments are coming due, to improve on-time repayment.',
        'A Go scheduler creates the visits, and Firebase push notifications tell each Business Partner what is due.',
      ],
    },
  },
  {
    id: 'graduation-loan',
    title: 'Graduation Loan',
    category: 'Backend',
    year: '2021',
    client,
    description:
      'Built self-service loan requests in Go for Android and web, with Midtrans payments and no committee or field team validation.',
    technologies: ['Golang', 'PostgreSQL', 'Midtrans'],
    details: {
      overview: [
        'I built a self-service loan feature in Golang that lets borrowers request a loan on their own, without committee intervention or field team validation.',
        'It supports both Android and web, stores its data in PostgreSQL and takes payments through Midtrans.',
      ],
    },
  },
];
