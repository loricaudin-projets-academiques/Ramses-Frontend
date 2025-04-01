import {
  Company,
  ContactEmployee,
  CompanyComment,
  StatusCompany,
} from './models/company-model';
import { User } from 'app/features/users/models/user';
import { Offer, OfferContractType, OfferStatus } from './models/offer-model';
import { Role } from 'app/features/users/models/role';
// Mock users for comments
const mockUsers: User[] = [
  {
    id: 1,
    casId: 'jdoe123',
    lastName: 'Doe',
    firstName: 'John',
    email: 'john.doe@example.com',
    role: Role.ADMIN,
    createdAt: new Date('2022-05-15'),
    updatedAt: new Date('2023-01-20'),
    profileDescription: 'Senior administrator with 10+ years of experience',
  },
  {
    id: 2,
    casId: 'ssmith456',
    lastName: 'Smith',
    firstName: 'Sarah',
    email: 'sarah.smith@example.com',
    role: Role.ADMIN,
    createdAt: new Date('2022-07-22'),
    updatedAt: new Date('2023-02-14'),
    profileDescription: 'Technical recruiter specializing in IT positions',
  },
  {
    id: 3,
    casId: 'mjones789',
    lastName: 'Jones',
    firstName: 'Mike',
    email: 'mike.jones@example.com',
    role: Role.ADMIN,
    createdAt: new Date('2022-09-10'),
    updatedAt: new Date('2023-03-05'),
    profileDescription: 'Team lead for the technical recruitment division',
  },
];

// Mock job offers
const mockOffers: Offer[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    description: 'Looking for an experienced Angular developer',
    location: 'Paris',
    contractType: OfferContractType.APPRENTICESHIP,
    startDate: new Date('2023-07-01'),
    duration: 12,
    status: OfferStatus.OPEN,
    createdAt: new Date('2023-06-10'),
  },
  {
    id: '2',
    title: 'Backend Engineer',
    description: 'Node.js expert needed for our growing team',
    location: 'Lyon',
    contractType: OfferContractType.APPRENTICESHIP,
    startDate: new Date('2023-06-01'),
    duration: 12,
    status: OfferStatus.OPEN,
    createdAt: new Date('2023-05-22'),
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    description: 'Create beautiful and functional interfaces for our products',
    location: 'Remote',
    contractType: OfferContractType.INTERNSHIP,
    startDate: new Date('2023-07-15'),
    duration: 6,
    status: OfferStatus.OPEN,
    createdAt: new Date('2023-07-05'),
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    description: 'Manage our cloud infrastructure and CI/CD pipelines',
    location: 'Toulouse',
    contractType: OfferContractType.APPRENTICESHIP,
    startDate: new Date('2023-05-01'),
    duration: 12,
    status: OfferStatus.OPEN,
    createdAt: new Date('2023-04-15'),
  },
  {
    id: '5',
    title: 'Data Scientist',
    description: 'Help us make sense of our data',
    location: 'Marseille',
    contractType: OfferContractType.INTERNSHIP,
    startDate: new Date('2023-07-01'),
    duration: 6,
    status: OfferStatus.OPEN,
    createdAt: new Date('2023-06-28'),
  },
];

export function getMockCompanies(): Company[] {
  // Create the companies first
  const companies: Company[] = [
    {
      id: 'company1',
      name: 'Tech Innovations Inc.',
      naf_code: '6201Z',
      address: '123 Tech Boulevard, Silicon Valley, CA',
      blacklisted: false,
      validated: true,
      created_date: new Date('2023-01-15'),
      updated_date: new Date('2023-06-22'),
      job_offers: [],
      contact_employes: [],
      company_comment: [],
    },
    {
      id: 'company2',
      name: 'Global Solutions Group',
      naf_code: '7022Z',
      address: '456 Business Avenue, New York, NY',
      blacklisted: false,
      validated: true,
      created_date: new Date('2022-11-08'),
      updated_date: new Date('2023-05-17'),
      job_offers: [],
      contact_employes: [],
      company_comment: [],
    },
    {
      id: 'company3',
      name: 'Eco Friendly Enterprises',
      naf_code: '3511Z',
      address: '789 Green Street, Portland, OR',
      blacklisted: false,
      validated: false,
      created_date: new Date('2023-03-21'),
      updated_date: new Date('2023-07-05'),
      job_offers: [],
      contact_employes: [],
      company_comment: [],
    },
    {
      id: 'company4',
      name: 'Data Analytics Pro',
      naf_code: '6311Z',
      address: '234 Info Lane, Austin, TX',
      blacklisted: true,
      validated: false,
      created_date: new Date('2022-09-30'),
      updated_date: new Date('2023-02-14'),
      job_offers: [],
      contact_employes: [],
      company_comment: [],
    },
    {
      id: 'company5',
      name: 'Creative Design Studio',
      naf_code: '7410Z',
      address: '567 Art Street, San Francisco, CA',
      blacklisted: false,
      validated: true,
      created_date: new Date('2023-02-05'),
      updated_date: new Date('2023-04-18'),
      job_offers: [],
      contact_employes: [],
      company_comment: [],
    },
    {
      id: 'company6',
      name: 'Financial Services Ltd',
      naf_code: '6419Z',
      address: '890 Money Avenue, Chicago, IL',
      blacklisted: false,
      validated: true,
      created_date: new Date('2022-12-10'),
      updated_date: new Date('2023-07-01'),
      job_offers: [],
      contact_employes: [],
      company_comment: [],
    },
  ];

  // Add contact employees
  const contactEmployees: ContactEmployee[] = [
    {
      contact_id: 'contact1',
      name: 'Alice Johnson',
      email: 'alice.johnson@techinnovations.com',
      phone: '(555) 123-4567',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[0],
    },
    {
      contact_id: 'contact2',
      name: 'Robert Williams',
      email: 'robert.williams@techinnovations.com',
      phone: '(555) 987-6543',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[0],
    },
    {
      contact_id: 'contact3',
      name: 'Jennifer Brown',
      email: 'jennifer.brown@globalsolutions.com',
      phone: '(555) 246-8135',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[1],
    },
    {
      contact_id: 'contact4',
      name: 'Michael Davis',
      email: 'michael.davis@ecofriendly.com',
      phone: '(555) 753-9512',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[2],
    },
    {
      contact_id: 'contact5',
      name: 'Emily Wilson',
      email: 'emily.wilson@dataanalytics.com',
      phone: '(555) 369-1478',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[3],
    },
    {
      contact_id: 'contact6',
      name: 'David Miller',
      email: 'david.miller@dataanalytics.com',
      phone: '(555) 852-7413',
      archived: true,
      status: StatusCompany.INACTIVE,
      company_id: '',
      company: companies[3],
    },
    {
      contact_id: 'contact7',
      name: 'Sophia Clark',
      email: 'sophia.clark@creativedesign.com',
      phone: '(555) 741-9632',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[4],
    },
    {
      contact_id: 'contact8',
      name: 'James Rodriguez',
      email: 'james.rodriguez@financialservices.com',
      phone: '(555) 852-3697',
      archived: false,
      status: StatusCompany.ACTIVE,
      company_id: '',
      company: companies[5],
    },
  ];

  // Add comments
  const companyComments: CompanyComment[] = [
    {
      id: 'comment1',
      author_id: mockUsers[0].id,
      company_id: companies[0].id,
      company: companies[0],
      author: mockUsers[0],
      content: 'Great company to work for!',
      created_at: new Date('2023-01-20'),
      updated_at: new Date('2023-01-20'),
    },
    {
      id: 'comment2',
      author_id: mockUsers[1].id,
      company_id: companies[0].id,
      company: companies[0],
      author: mockUsers[1],
      content: 'The company has a great work environment.',
      created_at: new Date('2023-02-15'),
      updated_at: new Date('2023-02-15'),
    },
    {
      id: 'comment3',
      author_id: mockUsers[2].id,
      company_id: companies[1].id,
      company: companies[1],
      author: mockUsers[2],
      content: 'The company has a great work culture and benefits.',
      created_at: new Date('2023-03-10'),
      updated_at: new Date('2023-03-10'),
    },
    {
      id: 'comment4',
      author_id: mockUsers[0].id,
      company_id: companies[3].id,
      company: companies[3],
      author: mockUsers[0],
      content: 'The company has a great work-life balance.',
      created_at: new Date('2023-04-05'),
      updated_at: new Date('2023-04-05'),
    },
    {
      id: 'comment5',
      author_id: mockUsers[1].id,
      company_id: companies[4].id,
      company: companies[4],
      author: mockUsers[1],
      content: 'Excellent company culture and work environment.',
      created_at: new Date('2023-05-01'),
      updated_at: new Date('2023-05-01'),
    },
    {
      id: 'comment6',
      author_id: mockUsers[2].id,
      company_id: companies[5].id,
      company: companies[5],
      author: mockUsers[2],
      content: 'Great company to work with!',
      created_at: new Date('2023-06-10'),
      updated_at: new Date('2023-06-10'),
    },
  ];

  // Assign job offers
  companies[0].job_offers = [mockOffers[0], mockOffers[3]];
  companies[1].job_offers = [mockOffers[1]];
  companies[2].job_offers = [mockOffers[4]];
  companies[3].job_offers = [mockOffers[2]];
  companies[4].job_offers = [mockOffers[0], mockOffers[2], mockOffers[3]];

  // Assign contact employees to companies
  companies[0].contact_employes = [contactEmployees[0], contactEmployees[1]];
  companies[1].contact_employes = [contactEmployees[2]];
  companies[2].contact_employes = [contactEmployees[3]];
  companies[3].contact_employes = [contactEmployees[4], contactEmployees[5]];
  companies[4].contact_employes = [contactEmployees[6]];
  companies[5].contact_employes = [contactEmployees[7]];

  // Assign comments
  companies[0].company_comment = [companyComments[0], companyComments[1]];
  companies[1].company_comment = [companyComments[2]];
  companies[3].company_comment = [companyComments[3]];
  companies[4].company_comment = [companyComments[4]];
  companies[5].company_comment = [companyComments[5]];

  return companies;
}

export function getCompanyByName(name: string): Company | undefined {
  return getMockCompanies().find((company) => company.name === name);
}

export function getCompanyById(id: string): Company | undefined {
  return getMockCompanies().find((company) => company.id === id);
}
