import { amarthaProjects } from './projects/amartha';
import { clientProjects } from './projects/clients';
import type { Project, CareerPosition } from '../types';

export const projects: Project[] = [...amarthaProjects, ...clientProjects];

export const careerPositions: CareerPosition[] = [
  {
    title: 'Software Engineer',
    company: 'Amartha Mikro Fintek, Jakarta',
    period: '2021 - Oct 2026',
    description:
      'I worked in the Lending domain, building and maintaining the Go backend behind loan origination and servicing, as microservices on clean architecture. That covers disbursement, billing allocation, installment payments, payment gateway integration and agreement (akad) handling. I co-designed the multi-partner loan platform, and designed cross-cutting features such as a centralized survey service and customer reporting.',
    technologies: ['Go', 'Clean Architecture', 'PostgreSQL', 'Kafka', 'Redis', 'Elasticsearch'],
  },
  {
    title: 'Backend Developer',
    company: 'Twiscode, Surabaya',
    period: '2020 - 2021',
    description:
      'I was part of the e-commerce team, building REST APIs in Golang integrated with payment and logistics services. I co-led an end-to-end school information system as the backend engineer, providing the APIs for its mobile app and back office on a modular Fiber architecture with Google and Apple sign-in. I worked with clients directly to keep delivery on their requirements, and led pilot projects that improved how the team worked.',
    technologies: ['Golang', 'Fiber', 'REST APIs', 'OAuth', 'Payment services', 'Logistics services'],
  },
  {
    title: 'Full Stack Developer',
    company: 'Quantum Leap, Surabaya',
    period: '2017 - 2020',
    description:
      'I led ERP and trading application development for clients in several sectors, mainly in Laravel, designing modular system architecture and managing the AWS servers for monitoring and upgrades. As full stack developer I led the Modern Store Building Autopos project, meeting the client directly and building its back office and the REST APIs for the mobile team. I delivered projects on schedule while working with clients, the team and management.',
    technologies: ['Laravel', 'PHP', 'REST API', 'jQuery', 'Ajax', 'MySQL', 'PostgreSQL', 'AWS'],
  },
];
