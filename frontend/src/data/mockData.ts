/**
 * DEVELOPMENT MOCK DATASETS
 * RCCSM College of Managements
 * Used for frontend-only interactive state until backend integration is connected.
 */

export interface MockDepartment {
  id: string;
  name: string;
  slug: string;
  code: string;
  type: 'SCIENCE' | 'ARTS' | 'COMMERCE' | 'COMPUTER_APPLICATIONS' | 'ADMINISTRATIVE';
  hodName: string;
  studentsCount: number;
  facultyCount: number;
  subjectsCount: number;
  isActive: boolean;
  description: string;
}

export interface MockCourse {
  id: string;
  name: string;
  code: string;
  stream: string;
  durationYears: number;
  framework: string;
  description: string;
}

export interface MockFaculty {
  id: string;
  employeeCode: string;
  name: string;
  department: string;
  departmentSlug: string;
  designation: string;
  qualification: string;
  experienceYrs: number;
  email: string;
  specialization: string;
}

export interface MockStudent {
  id: string;
  registrationNo: string;
  name: string;
  department: string;
  departmentSlug: string;
  course: string;
  batch: string;
  semester: string;
  attendancePct: number;
  feeStatus: 'PAID' | 'PENDING' | 'PARTIAL';
  status: 'ACTIVE' | 'TRANSFERRED';
}

export interface MockNotice {
  id: string;
  title: string;
  content: string;
  scope: 'PUBLIC' | 'COLLEGE_WIDE' | 'DEPARTMENT' | 'EXAMINATION';
  department?: string;
  date: string;
  isPinned?: boolean;
}

export interface MockEvent {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  description: string;
}

export const COLLEGE_INFO = {
  name: 'RCCSM College of Managements',
  shortName: 'RCCSM College of Managements',
  address: 'Nayagarh, Odisha, India',
  district: 'Nayagarh',
  state: 'Odisha',
  phone: '6357121862',
  email: 'rccsm@gmail.com',
  officeHours: 'Monday – Saturday, 10:00 AM – 4:30 PM',
};

export const MOCK_DEPARTMENTS: MockDepartment[] = [
  { id: 'd-bot', name: 'Botany', slug: 'botany', code: 'BOT', type: 'SCIENCE', hodName: 'Prof. R. K. Mohanty', studentsCount: 96, facultyCount: 4, subjectsCount: 14, isActive: true, description: 'Undergraduate teaching and practical laboratory studies in plant sciences, microbiology, and ecology.' },
  { id: 'd-phy', name: 'Physics', slug: 'physics', code: 'PHY', type: 'SCIENCE', hodName: 'Prof. S. Behera', studentsCount: 104, facultyCount: 5, subjectsCount: 16, isActive: true, description: 'Core and laboratory instruction in mechanics, optics, electronics, quantum mechanics, and solid-state physics.' },
  { id: 'd-chem', name: 'Chemistry', slug: 'chemistry', code: 'CHEM', type: 'SCIENCE', hodName: 'Prof. A. K. Sahoo', studentsCount: 102, facultyCount: 5, subjectsCount: 15, isActive: true, description: 'Organic, inorganic, physical, and analytical chemistry with dedicated practical laboratories.' },
  { id: 'd-zoo', name: 'Zoology', slug: 'zoology', code: 'ZOO', type: 'SCIENCE', hodName: 'Prof. M. Pradhan', studentsCount: 92, facultyCount: 4, subjectsCount: 14, isActive: true, description: 'Animal physiology, genetics, biodiversity, and environmental biology studies.' },
  { id: 'd-math', name: 'Mathematics', slug: 'mathematics', code: 'MATH', type: 'SCIENCE', hodName: 'Prof. D. K. Nayak', studentsCount: 88, facultyCount: 4, subjectsCount: 14, isActive: true, description: 'Pure and applied mathematics including calculus, algebra, differential equations, and numerical methods.' },
  { id: 'd-cs', name: 'Computer Science', slug: 'computer-science', code: 'CS', type: 'COMPUTER_APPLICATIONS', hodName: 'Prof. P. K. Rout', studentsCount: 78, facultyCount: 4, subjectsCount: 12, isActive: true, description: 'Programming, data structures, database management systems, and modern computing skills.' },
  { id: 'd-eng', name: 'English', slug: 'english', code: 'ENG', type: 'ARTS', hodName: 'Prof. S. Mishra', studentsCount: 110, facultyCount: 4, subjectsCount: 12, isActive: true, description: 'English literature, communication skills, and ability enhancement courses.' },
  { id: 'd-odia', name: 'Odia', slug: 'odia', code: 'ODIA', type: 'ARTS', hodName: 'Prof. B. C. Panda', studentsCount: 128, facultyCount: 4, subjectsCount: 12, isActive: true, description: 'Odia literature, regional heritage, grammar, and creative writing.' },
  { id: 'd-hist', name: 'History', slug: 'history', code: 'HIST', type: 'ARTS', hodName: 'Prof. N. K. Das', studentsCount: 115, facultyCount: 3, subjectsCount: 12, isActive: true, description: 'Indian, Odisha, and world history with archival and seminar projects.' },
  { id: 'd-pol', name: 'Political Science', slug: 'political-science', code: 'POL', type: 'ARTS', hodName: 'Prof. K. L. Swain', studentsCount: 118, facultyCount: 3, subjectsCount: 12, isActive: true, description: 'Indian constitution, political theory, public administration, and international relations.' },
  { id: 'd-econ', name: 'Economics', slug: 'economics', code: 'ECON', type: 'ARTS', hodName: 'Prof. T. Tripathy', studentsCount: 94, facultyCount: 3, subjectsCount: 12, isActive: true, description: 'Microeconomics, macroeconomics, rural development, and quantitative economics.' },
  { id: 'd-com', name: 'Commerce', slug: 'commerce', code: 'COM', type: 'COMMERCE', hodName: 'Prof. J. K. Parida', studentsCount: 135, facultyCount: 5, subjectsCount: 15, isActive: true, description: 'Financial accounting, corporate law, taxation, banking, and business management.' },
];

export const MOCK_COURSES: MockCourse[] = [
  { id: 'c-bsc', name: 'Bachelor of Science (B.Sc. Honours / Major)', code: 'BSC-HONS', stream: 'Science', durationYears: 3, framework: 'NEP-UGCF / CBCS', description: 'Physics, Chemistry, Botany, Zoology, Mathematics, and Computer Science tracks.' },
  { id: 'c-ba', name: 'Bachelor of Arts (B.A. Honours / Major)', code: 'BA-HONS', stream: 'Arts', durationYears: 3, framework: 'NEP-UGCF / CBCS', description: 'Odia, English, History, Political Science, and Economics tracks.' },
  { id: 'c-bcom', name: 'Bachelor of Commerce (B.Com. Honours / Major)', code: 'BCOM-HONS', stream: 'Commerce', durationYears: 3, framework: 'NEP-UGCF / CBCS', description: 'Accounting, Finance, Business Economics, and Commercial Law.' },
];

export const MOCK_FACULTY: MockFaculty[] = [
  { id: 'f-1', employeeCode: 'RCCSM-FAC-001', name: 'Prof. Satyajit Behera', department: 'Physics', departmentSlug: 'physics', designation: 'Head & Lecturer in Physics', qualification: 'M.Sc., M.Phil.', experienceYrs: 11, email: 's.behera@rccsm.local', specialization: 'Condensed Matter Physics' },
  { id: 'f-2', employeeCode: 'RCCSM-FAC-002', name: 'Prof. R. K. Mohanty', department: 'Botany', departmentSlug: 'botany', designation: 'Head & Lecturer in Botany', qualification: 'M.Sc., Ph.D.', experienceYrs: 14, email: 'rk.mohanty@rccsm.local', specialization: 'Plant Pathology & Ecology' },
  { id: 'f-3', employeeCode: 'RCCSM-FAC-003', name: 'Prof. A. K. Sahoo', department: 'Chemistry', departmentSlug: 'chemistry', designation: 'Lecturer in Chemistry', qualification: 'M.Sc. (Organic)', experienceYrs: 9, email: 'ak.sahoo@rccsm.local', specialization: 'Organic Synthesis' },
  { id: 'f-4', employeeCode: 'RCCSM-FAC-004', name: 'Prof. J. K. Parida', department: 'Commerce', departmentSlug: 'commerce', designation: 'Head & Lecturer in Commerce', qualification: 'M.Com., MBA', experienceYrs: 12, email: 'jk.parida@rccsm.local', specialization: 'Corporate Accounting' },
  { id: 'f-5', employeeCode: 'RCCSM-FAC-005', name: 'Prof. S. Mishra', department: 'English', departmentSlug: 'english', designation: 'Lecturer in English', qualification: 'M.A., M.Phil.', experienceYrs: 8, email: 's.mishra@rccsm.local', specialization: 'Modern Literature' },
  { id: 'f-6', employeeCode: 'RCCSM-FAC-006', name: 'Prof. P. K. Rout', department: 'Computer Science', departmentSlug: 'computer-science', designation: 'Lecturer in Computer Science', qualification: 'MCA, M.Tech.', experienceYrs: 7, email: 'pk.rout@rccsm.local', specialization: 'Database & Web Systems' },
];

export const MOCK_STUDENTS: MockStudent[] = [
  { id: 's-1', registrationNo: 'RCCSM-BSC-2025-001', name: 'Subham Nayak', department: 'Physics', departmentSlug: 'physics', course: 'B.Sc. (Hons)', batch: '2025-28', semester: 'Semester I', attendancePct: 88, feeStatus: 'PAID', status: 'ACTIVE' },
  { id: 's-2', registrationNo: 'RCCSM-BSC-2025-014', name: 'Ankita Pradhan', department: 'Botany', departmentSlug: 'botany', course: 'B.Sc. (Hons)', batch: '2025-28', semester: 'Semester I', attendancePct: 92, feeStatus: 'PAID', status: 'ACTIVE' },
  { id: 's-3', registrationNo: 'RCCSM-BA-2024-032', name: 'Rakesh Kumar Jena', department: 'History', departmentSlug: 'history', course: 'B.A. (Hons)', batch: '2024-27', semester: 'Semester III', attendancePct: 79, feeStatus: 'PENDING', status: 'ACTIVE' },
  { id: 's-4', registrationNo: 'RCCSM-BCOM-2024-019', name: 'Priyanka Swain', department: 'Commerce', departmentSlug: 'commerce', course: 'B.Com. (Hons)', batch: '2024-27', semester: 'Semester III', attendancePct: 85, feeStatus: 'PAID', status: 'ACTIVE' },
  { id: 's-5', registrationNo: 'RCCSM-BSC-2023-008', name: 'Biswajit Sahoo', department: 'Chemistry', departmentSlug: 'chemistry', course: 'B.Sc. (Hons)', batch: '2023-26', semester: 'Semester V', attendancePct: 90, feeStatus: 'PARTIAL', status: 'ACTIVE' },
  { id: 's-6', registrationNo: 'RCCSM-BA-2025-041', name: 'Lipsa Mohanty', department: 'Odia', departmentSlug: 'odia', course: 'B.A. (Hons)', batch: '2025-28', semester: 'Semester I', attendancePct: 94, feeStatus: 'PAID', status: 'ACTIVE' },
];

export const MOCK_NOTICES: MockNotice[] = [
  { id: 'n-1', title: 'UG Admission & Academic Calendar 2025-26 — B.A. / B.Sc. / B.Com.', content: 'Orientation and document verification schedule for first-year degree students at Nayagarh Campus, Nayagarh.', scope: 'PUBLIC', date: '2025-07-15', isPinned: true },
  { id: 'n-2', title: 'Semester I & III Internal Assessment Timetable', content: 'Departmental internal assessment examinations will be conducted as per the notified schedule.', scope: 'EXAMINATION', date: '2025-10-08', isPinned: true },
  { id: 'n-3', title: 'Physics Practical Batch Allocation — Sem I', content: 'B.Sc. Physics Honours students are requested to check their laboratory batch schedule.', scope: 'DEPARTMENT', department: 'Physics', date: '2025-09-02' },
  { id: 'n-4', title: 'NSS Special Camp & Blood Donation Awareness Drive', content: 'Student volunteers are invited to register with the NSS Programme Officer.', scope: 'COLLEGE_WIDE', date: '2025-11-12' },
];

export const MOCK_EVENTS: MockEvent[] = [
  { id: 'e-1', title: 'Annual Science Exhibition & Model Showcase', category: 'Academic', date: '2026-01-22', location: 'Science Block, Nayagarh Campus', description: 'Student-led projects across Physics, Chemistry, Botany, Zoology, and Computer Science.' },
  { id: 'e-2', title: 'Inter-Departmental Debate & Literary Fest', category: 'Cultural', date: '2026-02-05', location: 'College Auditorium', description: 'Odia and English elocution, essay writing, and quiz competitions.' },
  { id: 'e-3', title: 'Annual Athletic Meet 2026', category: 'Sports', date: '2026-02-18', location: 'College Playground', description: 'Track, field, and team events for degree students.' },
];

export const MOCK_ACHIEVEMENTS = [
  { id: 'ach-1', title: 'University Merit Distinction in B.Sc. Physics', student: 'Subham Nayak & Batchmates', year: '2025', detail: 'Consistent first-class distinction in semester examinations.' },
  { id: 'ach-2', title: 'District Level NSS Community Service Recognition', student: 'RCCSM College of Managements NSS Unit', year: '2025', detail: 'Recognised for rural literacy and environmental plantation drives in Nayagarh.' },
  { id: 'ach-3', title: 'Inter-College Science Seminar Award', student: 'Ankita Pradhan (Botany)', year: '2024', detail: 'First prize in regional biodiversity conservation presentation.' },
];

export const MOCK_GALLERY = [
  { id: 'g-1', title: 'Nayagarh Academic Block', category: 'Campus', caption: 'Main college building at Nayagarh, Nayagarh' },
  { id: 'g-2', title: 'Physics & Chemistry Laboratories', category: 'Laboratories', caption: 'Undergraduate practical experimentation sessions' },
  { id: 'g-3', title: 'Central Reading Room & Library', category: 'Library', caption: 'Reference books and quiet study hall' },
  { id: 'g-4', title: 'Annual Cultural & Sports Meet', category: 'Student Life', caption: 'Students participating in annual athletics and cultural showcase' },
  { id: 'g-5', title: 'NSS Plantation Drive', category: 'NSS', caption: 'Green campus initiative by student volunteers' },
  { id: 'g-6', title: 'Computer Science Lab', category: 'Laboratories', caption: 'Practical computing and programming sessions' },
];

export const MOCK_AUDIT_LOGS = [
  { id: 'al-1', action: 'CREATE_DEPARTMENT', entity: 'Department: Computer Science', actor: 'superadmin@rccsm.local', timestamp: '2025-12-22 10:14 AM' },
  { id: 'al-2', action: 'PUBLISH_NOTICE', entity: 'Notice: Internal Assessment Timetable', actor: 'exam.admin@rccsm.local', timestamp: '2025-12-22 11:40 AM' },
  { id: 'al-3', action: 'VERIFY_ADMISSION', entity: 'Application: RCCSM-ENQ-849210', actor: 'admission@rccsm.local', timestamp: '2025-12-23 09:05 AM' },
  { id: 'al-4', action: 'APPROVE_IQAC_REPORT', entity: 'AQAR Criterion II Documentation', actor: 'iqac@rccsm.local', timestamp: '2025-12-23 11:20 AM' },
];

export interface GenericErpRecord {
  id: string;
  code: string;
  title: string;
  category: string;
  owner: string;
  status: string;
  date: string;
}

export const MOCK_MODULE_RECORDS: Record<string, GenericErpRecord[]> = {
  admissions: [
    { id: 'ad-1', code: 'RCCSM-ADM-101', title: 'Soumya Ranjan Behera (B.Sc. Physics)', category: 'Science', owner: '84.5% (+2)', status: 'VERIFIED', date: '2025-07-12' },
    { id: 'ad-2', code: 'RCCSM-ADM-102', title: 'Swati Mishra (B.A. English)', category: 'Arts', owner: '79.2% (+2)', status: 'MERIT_LISTED', date: '2025-07-14' },
    { id: 'ad-3', code: 'RCCSM-ADM-103', title: 'Debasis Parida (B.Com. Honours)', category: 'Commerce', owner: '81.0% (+2)', status: 'ADMITTED', date: '2025-07-16' },
  ],
  examinations: [
    { id: 'ex-1', code: 'SEM1-INT-25', title: 'Semester I Internal Assessment', category: 'Internal', owner: 'All Departments', status: 'PUBLISHED', date: '2025-11-10' },
    { id: 'ex-2', code: 'SEM3-PRAC-25', title: 'Semester III Practical Examination', category: 'Practical', owner: 'Science Wing', status: 'APPROVED', date: '2025-12-04' },
  ],
  finance: [
    { id: 'fn-1', code: 'INV-2025-001', title: 'Annual Tuition & Lab Fee — Subham Nayak', category: 'Tuition', owner: '₹4,850', status: 'PAID', date: '2025-08-01' },
    { id: 'fn-2', code: 'INV-2025-002', title: 'Semester Exam Fee — Rakesh Kumar Jena', category: 'Examination', owner: '₹1,200', status: 'PENDING', date: '2025-11-05' },
  ],
  library: [
    { id: 'lb-1', code: 'BK-PHY-402', title: 'Introduction to Electrodynamics — D. J. Griffiths', category: 'Physics', owner: '6 Copies', status: 'AVAILABLE', date: '2025-06-10' },
    { id: 'lb-2', code: 'BK-BOT-118', title: 'Textbook of Botany — Vashishta', category: 'Botany', owner: '4 Copies', status: 'ISSUED', date: '2025-09-18' },
  ],
  hostel: [
    { id: 'hs-1', code: 'HST-B-104', title: 'Boys Hostel Block A — Room 104', category: 'Accommodation', owner: '2 / 2 Beds', status: 'OCCUPIED', date: '2025-08-01' },
    { id: 'hs-2', code: 'HST-G-201', title: 'Girls Hostel Block B — Room 201', category: 'Accommodation', owner: '1 / 2 Beds', status: 'AVAILABLE', date: '2025-08-01' },
  ],
  transport: [
    { id: 'tr-1', code: 'RT-NYG-01', title: 'Nayagarh – Daspalla Morning Route', category: 'Bus Route', owner: '38 Students', status: 'ACTIVE', date: '2025-07-20' },
    { id: 'tr-2', code: 'RT-NYG-02', title: 'Nayagarh – Khandapada Route', category: 'Bus Route', owner: '32 Students', status: 'ACTIVE', date: '2025-07-20' },
  ],
  hr: [
    { id: 'hr-1', code: 'EMP-2025-01', title: 'Teaching & Lab Staff Payroll — Dec 2025', category: 'Payroll', owner: '48 Staff', status: 'PROCESSED', date: '2025-12-01' },
    { id: 'hr-2', code: 'LV-2025-14', title: 'Casual Leave Request — Prof. S. Mishra', category: 'Leave', owner: '2 Days', status: 'APPROVED', date: '2025-12-18' },
  ],
  iqac: [
    { id: 'iq-1', code: 'AQAR-C1', title: 'Criterion I: Curricular Aspects & NEP Mapping', category: 'IQAC', owner: 'IQAC Coordinator', status: 'VERIFIED', date: '2025-11-20' },
    { id: 'iq-2', code: 'NAAC-SSR-2', title: 'Criterion II: Teaching-Learning & Evaluation', category: 'NAAC', owner: 'Academic Council', status: 'IN_REVIEW', date: '2025-12-10' },
  ],
  cms: [
    { id: 'cm-1', code: 'PG-HOME', title: 'Homepage Hero & Institutional Highlights', category: 'Website Page', owner: 'CMS Admin', status: 'PUBLISHED', date: '2025-12-01' },
    { id: 'cm-2', code: 'PG-ADM', title: 'Admission Guidelines 2025-26', category: 'Website Page', owner: 'CMS Admin', status: 'PUBLISHED', date: '2025-07-05' },
  ],
};
