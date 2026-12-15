import { amarthaProjects } from './projects/amartha';
import { clientProjects } from './projects/clients';
import type { Project, CareerPosition } from '../types';

export const projects: Project[] = [...amarthaProjects, ...clientProjects];

export const careerPositions: CareerPosition[] = [
  {
    title: 'Software Engineer',
    company: 'Amartha Mikro Fintek, Jakarta',
    period: '2021 - Present',
    description:
      'I work in the Lending domain, building and maintaining the backend behind loan origination and servicing. That covers disbursement, billing allocation, installment payments, payment gateway integration and agreement (akad) handling. I also design cross-cutting features such as the multi-partner loan platform, a centralized survey service and customer reporting.',
    technologies: ['Go', 'PostgreSQL', 'Kafka', 'Redis', 'Elasticsearch'],
  },
  {
    title: 'Backend Developer',
    company: 'Twiscode, Surabaya',
    period: '2020 - 2021',
    description:
      'I was part of the e-commerce team. I built REST APIs in Golang and integrated them with payment and logistics services. I worked with clients directly to keep delivery on their requirements, and led pilot projects that improved how the team worked.',
    technologies: ['Golang', 'REST APIs', 'Payment services', 'Logistics services'],
  },
  {
    title: 'Full Stack Developer',
    company: 'Quantum Leap, Surabaya',
    period: '2017 - 2020',
    description:
      'I led ERP and trading application development for clients in several sectors, mainly in Laravel. I delivered projects on schedule while working with clients, the team and management. I designed system architecture and managed the AWS servers for monitoring and upgrades.',
    technologies: ['Laravel', 'PHP', 'jQuery', 'Ajax', 'MySQL', 'PostgreSQL', 'AWS'],
  },
];
