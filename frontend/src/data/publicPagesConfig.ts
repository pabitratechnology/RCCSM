import { EditorialPageConfig } from '../pages/website/EditorialPage';

export const PUBLIC_EDITORIAL_PAGES: Record<string, EditorialPageConfig> = {
  history: {
    badge: 'Heritage & Milestones',
    title: 'College History',
    subtitle: 'Serving higher education in Nayagarh and Nayagarh district with dedication to Arts, Science, and Commerce.',
    sections: [
      {
        heading: 'Foundation & Purpose',
        body: 'RCCSM College of Managements was established to bring accessible undergraduate degree education to rural and semi-urban students in Nayagarh district, Odisha.',
        bullets: ['Established at Nayagarh, Nayagarh', 'Expanded across Arts, Science, and Commerce streams', 'Continuous focus on student mentorship and academic discipline'],
      },
      {
        heading: 'Growth & Modernization',
        body: 'Over the years, the institution has developed dedicated science laboratories, a central library, computer facilities, and an integrated digital ERP ecosystem.',
      },
    ],
    timeline: [
      { yearOrStep: 'Phase 1', title: 'Establishment at Nayagarh', desc: 'Founded to serve undergraduate students across Nayagarh district.' },
      { yearOrStep: 'Phase 2', title: 'Department & Lab Expansion', desc: 'Added dedicated Science, Arts, Commerce, and Computer Science wings.' },
      { yearOrStep: 'Phase 3', title: 'NEP-UGCF & Digital Campus', desc: 'Adopted modern semester structures and centralized web portals.' },
    ],
    ctaLabel: 'Explore Programmes',
    ctaTo: '/courses',
  },
  'vision-mission': {
    badge: 'Core Values',
    title: 'Vision & Mission',
    subtitle: 'Guiding principles of RCCSM College of Managements.',
    sections: [
      {
        heading: 'Institutional Vision',
        body: 'To empower youth with inclusive, quality undergraduate education, scientific temper, ethical leadership, and community responsibility.',
      },
      {
        heading: 'Institutional Mission',
        body: 'To deliver structured NEP/UGCF and CBCS curricula supported by practical laboratories, library resources, and transparent academic governance.',
        bullets: ['Academic rigour across B.A., B.Sc., and B.Com.', 'Skill enhancement & career readiness', 'Inclusive support for rural learners'],
      },
    ],
  },
  'principal-message': {
    badge: 'Leadership',
    title: "Principal's Message",
    subtitle: 'Welcome to RCCSM College of Managements.',
    sections: [
      {
        heading: 'Message to Students & Parents',
        body: 'Higher education is the foundation of personal growth and social progress. At RCCSM College of Managements, our faculty and staff are committed to nurturing curiosity, discipline, and academic excellence in every student.',
      },
      {
        heading: 'Academic Commitment',
        body: 'With our centralized digital ERP, students and parents have transparent access to attendance, internal assessments, notices, and academic resources.',
      },
    ],
  },
  management: {
    badge: 'Governance',
    title: 'Chairman & Management',
    subtitle: 'Institutional leadership guiding academic policy, infrastructure, and student welfare.',
    sections: [
      {
        heading: 'Trust & Management Committee',
        body: 'The management oversees long-term institutional development, campus infrastructure expansion, and faculty recruitment.',
      },
      {
        heading: 'Administrative Transparency',
        body: 'All institutional policies, financial audits, and academic calendars are reviewed periodically in alignment with state higher education norms.',
      },
    ],
  },
  'governing-body': {
    badge: 'Statutory Body',
    title: 'Governing Body',
    subtitle: 'Oversight of institutional governance, academic standards, and statutory compliance.',
    sections: [
      {
        heading: 'Role of the Governing Body',
        body: 'The Governing Body reviews institutional budgets, faculty appointments, academic expansion, and student welfare initiatives.',
      },
      {
        heading: 'Composition',
        body: 'Includes management representatives, the Principal (Ex-Officio Secretary), senior faculty representatives, and university/state nominees as applicable.',
      },
    ],
  },
  administration: {
    badge: 'College Office',
    title: 'Administration',
    subtitle: 'Academic, examination, finance, and student support administration.',
    sections: [
      {
        heading: 'Administrative Offices',
        body: 'The college office handles admissions, university registration, scholarships, certificates, and accounts.',
        bullets: ['Admission & Academic Cell', 'Examination & Evaluation Cell', 'Accounts & Scholarship Desk', 'IQAC & Documentation Cell'],
      },
      {
        heading: 'Office Timings',
        body: 'Monday to Saturday, 10:00 AM to 4:30 PM at Nayagarh Main Campus, Nayagarh. Helpline: 6370584682.',
      },
    ],
  },
  'academic-council': {
    badge: 'Academic Governance',
    title: 'Academic Council',
    subtitle: 'Coordinating curriculum delivery, timetables, internal assessments, and department plans.',
    sections: [
      {
        heading: 'Mandate',
        body: 'Comprising the Principal and Heads of all academic departments, the Academic Council oversees NEP/UGCF & CBCS implementation, practical schedules, and academic calendars.',
      },
      {
        heading: 'Quality Initiatives',
        body: 'Works closely with IQAC to review semester performance, mentor-mentee systems, and student feedback.',
      },
    ],
  },
  admissions: {
    badge: 'Admissions 2025–26',
    title: 'Undergraduate Admissions',
    subtitle: 'Apply for B.A., B.Sc., and B.Com. (Honours / Major) programmes at RCCSM College of Managements.',
    sections: [
      {
        heading: 'Streams Offered',
        body: 'Admissions are conducted for three-year / four-year NEP-UGCF undergraduate programmes across Science, Arts, and Commerce.',
        bullets: ['B.Sc. (Botany, Physics, Chemistry, Zoology, Mathematics, Computer Science)', 'B.A. (Odia, English, History, Political Science, Economics)', 'B.Com. (Accounting & Commerce)'],
      },
      {
        heading: 'How to Apply',
        body: 'Submit your online admission enquiry on the homepage or visit the college admission desk with +2 mark sheets and transfer certificates.',
      },
    ],
    timeline: [
      { yearOrStep: 'Step 1', title: 'Submit Application / Enquiry', desc: 'Apply through the authorized admission portal or college admission desk.' },
      { yearOrStep: 'Step 2', title: 'Merit List & Document Verification', desc: 'Original +2 mark sheets, CLC, and conduct certificate verification.' },
      { yearOrStep: 'Step 3', title: 'Fee Payment & Enrollment', desc: 'Confirm seat allocation and receive Student Portal credentials.' },
    ],
    faqs: [
      { q: 'What is the eligibility for B.Sc. (Honours / Major)?', a: 'Passed +2 Science (CHSE Odisha or equivalent) with required subject combinations.' },
      { q: 'Which documents are mandatory at verification?', a: '10th & +2 mark sheets, CLC, Conduct Certificate, passport photos, and category certificate if applicable.' },
    ],
    ctaLabel: 'Submit Admission Enquiry',
    ctaTo: '/#admissions',
  },
  'admission-guidelines': {
    badge: 'Admission Process',
    title: 'Admission Guidelines',
    subtitle: 'Step-by-step instructions for document verification, merit selection, and enrollment.',
    sections: [
      {
        heading: 'Required Documents',
        body: 'Applicants must bring original and self-attested copies during verification.',
        bullets: ['10th & +2 Mark Sheets and Certificates', 'College Leaving Certificate (CLC) & Conduct Certificate', 'Recent Passport-size Photographs', 'Caste / Income / Residence Certificate (if applicable)'],
      },
      {
        heading: 'Verification & Fee Payment',
        body: 'Admission is confirmed upon document verification by the Admission Admin and receipt of prescribed admission fees.',
      },
    ],
  },
  eligibility: {
    badge: 'Eligibility',
    title: 'Eligibility Criteria',
    subtitle: 'Minimum academic qualifications for B.A., B.Sc., and B.Com. admission.',
    sections: [
      {
        heading: 'B.Sc. (Honours / Major)',
        body: 'Passed +2 Science (CHSE Odisha or equivalent) with required subject combinations for Physics, Chemistry, Botany, Zoology, Mathematics, or Computer Science.',
      },
      {
        heading: 'B.A. & B.Com. (Honours / Major)',
        body: 'Passed +2 Arts, Science, or Commerce (CHSE Odisha or equivalent) as per state/university admission regulations.',
      },
    ],
  },
  examination: {
    badge: 'Examinations',
    title: 'Examination Information',
    subtitle: 'Internal assessments, practicals, and university semester examination guidelines.',
    sections: [
      {
        heading: 'Continuous & Internal Assessment',
        body: 'Internal assessments, attendance eligibility, and practical records are maintained by each department and verified by the Examination Cell.',
      },
      {
        heading: 'University Examinations',
        body: 'End-semester theory and practical examinations follow the affiliating university schedule. Official hall tickets and results are notified on the Student Portal.',
      },
    ],
    ctaLabel: 'Open Student Portal',
    ctaTo: '/student/login',
  },
  'student-activities': {
    badge: 'Campus Life',
    title: 'Student Activities',
    subtitle: 'Holistic development beyond the classroom through clubs, seminars, and cultural forums.',
    sections: [
      {
        heading: 'Academic & Literary Societies',
        body: 'Departmental seminars, science exhibitions, debate competitions, and wall magazines encourage critical thinking and creativity.',
      },
      {
        heading: 'Youth & Community Engagement',
        body: 'Active student participation in NSS, Youth Red Cross, environmental awareness, and annual cultural celebrations.',
      },
    ],
  },
  infrastructure: {
    badge: 'Campus Facilities',
    title: 'Campus Infrastructure',
    subtitle: 'Modern academic blocks, laboratories, library, and student amenities at Nayagarh, Nayagarh.',
    sections: [
      {
        heading: 'Academic & Digital Facilities',
        body: 'Spacious classrooms, seminar hall, computer laboratory, and campus-wide digital ERP governance.',
      },
      {
        heading: 'Student Amenities',
        body: 'Reading room, drinking water facilities, common rooms, playground, and transport connectivity across Nayagarh.',
      },
    ],
  },
  library: {
    badge: 'Knowledge Resource',
    title: 'Central Library',
    subtitle: 'Supporting undergraduate study with textbooks, reference volumes, and reading rooms.',
    sections: [
      {
        heading: 'Collection & Services',
        body: 'The library maintains subject-wise textbooks for Arts, Science, and Commerce, reference encyclopedias, periodicals, and competitive exam guides.',
      },
      {
        heading: 'Digital Library & Circulation',
        body: 'Students can search book availability, view issued books, and track return due dates through the Student Portal.',
      },
    ],
  },
  laboratories: {
    badge: 'Practical Learning',
    title: 'Science & Computer Laboratories',
    subtitle: 'Hands-on experimentation across Physics, Chemistry, Botany, Zoology, and Computer Science.',
    sections: [
      {
        heading: 'Science Laboratories',
        body: 'Equipped with optical instruments, analytical apparatus, microscopes, specimens, and safety infrastructure for undergraduate practicals.',
      },
      {
        heading: 'Computer Laboratory',
        body: 'Workstations for programming, database practicals, and skill enhancement courses.',
      },
    ],
  },
  'sports-cultural': {
    badge: 'Co-Curricular',
    title: 'Sports & Cultural Activities',
    subtitle: 'Encouraging teamwork, fitness, and artistic expression.',
    sections: [
      {
        heading: 'Annual Athletic Meet',
        body: 'Track and field competitions, cricket, volleyball, and indoor games organized every academic session.',
      },
      {
        heading: 'Cultural Fest & Competitions',
        body: 'Music, drama, Odia & English elocution, and traditional cultural showcases.',
      },
    ],
  },
  nss: {
    badge: 'Social Responsibility',
    title: 'NSS & Community Outreach',
    subtitle: 'Not Me But You — National Service Scheme activities at RCCSM College of Managements.',
    sections: [
      {
        heading: 'Community Initiatives',
        body: 'Tree plantation drives, Swachh Bharat campaigns, blood donation awareness, and rural literacy outreach in Nayagarh.',
      },
      {
        heading: 'Annual Special Camp',
        body: 'Seven-day residential NSS camp focusing on village development and civic awareness.',
      },
    ],
  },
  research: {
    badge: 'Academic Inquiry',
    title: 'Research & Publications',
    subtitle: 'Faculty publications, student project reports, and departmental seminars.',
    sections: [
      {
        heading: 'Faculty Research',
        body: 'Faculty members contribute papers, seminar proceedings, and academic articles across Science, Humanities, and Commerce.',
      },
      {
        heading: 'Undergraduate Projects',
        body: 'Final-year students undertake supervised project work and field studies.',
      },
    ],
  },
  news: {
    badge: 'Campus Updates',
    title: 'College News',
    subtitle: 'Recent institutional announcements, academic milestones, and campus highlights.',
    sections: [
      {
        heading: 'Digital Campus ERP Rollout',
        body: 'RCCSM College of Managements introduces unified digital portals for students, faculty, and department administrators.',
      },
      {
        heading: 'Academic Session 2025–26',
        body: 'Orientation, practical batch allocations, and internal assessment calendars are now published online.',
      },
    ],
  },
  achievements: {
    badge: 'Pride of RCCSM',
    title: 'Student Achievements',
    subtitle: 'Celebrating academic distinctions, sports medals, and community service awards.',
    sections: [
      {
        heading: 'Academic Distinctions',
        body: 'Consistent first-class honours results across B.Sc., B.A., and B.Com. cohorts.',
      },
      {
        heading: 'Co-Curricular Honours',
        body: 'Recognition in district-level science seminars, NSS outreach, and inter-college cultural events.',
      },
    ],
  },
  alumni: {
    badge: 'Alumni Network',
    title: 'Alumni Association',
    subtitle: 'Connecting graduates of RCCSM College of Managements across careers and higher studies.',
    sections: [
      {
        heading: 'Alumni Engagement',
        body: 'Graduates contribute through career guidance talks, mentorship, and annual alumni meets.',
      },
      {
        heading: 'Alumni Registration',
        body: 'Former students can register through the Student/Alumni portal to stay connected with college events.',
      },
    ],
  },
  careers: {
    badge: 'Join Our Team',
    title: 'Careers & Recruitment',
    subtitle: 'Teaching and non-teaching opportunities at RCCSM College of Managements.',
    sections: [
      {
        heading: 'Faculty & Staff Openings',
        body: 'Recruitment notices for Lecturers, Laboratory Assistants, and Administrative Staff are published here as per governing body approvals.',
      },
      {
        heading: 'How to Apply',
        body: 'Send your CV and academic credentials to rccsm@gmail.com or contact the college office.',
      },
    ],
  },
  'mandatory-disclosures': {
    badge: 'Compliance',
    title: 'Mandatory Disclosures',
    subtitle: 'Statutory institutional information, policies, and committee records.',
    sections: [
      {
        heading: 'Institutional Committees',
        body: 'Active statutory committees ensuring campus safety, transparency, and student welfare.',
        bullets: ['Anti-Ragging Committee & Squad', 'Student Grievance Redressal Cell', 'Internal Complaints Committee', 'SC/ST & Scholarship Facilitation Cell'],
      },
      {
        heading: 'Verification Note',
        body: 'Official accreditation, affiliation, and intake documents are published only after verification by the Super Admin.',
      },
    ],
  },
  iqac: {
    badge: 'Quality Assurance',
    title: 'Internal Quality Assurance Cell (IQAC)',
    subtitle: 'Continuous improvement in teaching-learning, evaluation, and institutional governance.',
    sections: [
      {
        heading: 'IQAC Objectives',
        body: 'Developing quality benchmarks, organizing academic audits, collecting stakeholder feedback, and preparing Annual Quality Assurance Reports (AQAR).',
      },
      {
        heading: 'IQAC Portal',
        body: 'Criteria-wise supporting documents and meeting minutes are managed in the IQAC Admin panel.',
      },
    ],
  },
  naac: {
    badge: 'Accreditation Readiness',
    title: 'NAAC Documentation',
    subtitle: 'Seven-criterion institutional documentation and quality metrics.',
    sections: [
      {
        heading: 'Criteria-Wise Records',
        body: 'Curricular aspects, teaching-learning, research, infrastructure, student support, governance, and institutional best practices.',
      },
      {
        heading: 'Document Repository',
        body: 'Managed centrally by the NAAC Admin and Super Admin with audit trails.',
      },
    ],
  },
  downloads: {
    badge: 'Resource Center',
    title: 'Official Downloads & Forms',
    subtitle: 'Academic calendars, admission guidelines, syllabus references, and institutional forms (frontend placeholders until official PDFs are uploaded).',
    sections: [
      {
        heading: 'Document Verification Notice',
        body: 'All downloadable PDFs are managed centrally via the Website CMS and verified by college administration prior to publication.',
      },
      {
        heading: 'Student Forms',
        body: 'Students may also request bonafide certificates and fee receipts directly inside the Student Portal.',
      },
    ],
    downloads: [
      { title: 'Academic Calendar 2025–26', category: 'Academics', sizeLabel: 'PDF • 420 KB' },
      { title: 'UG Admission Prospectus & Guidelines', category: 'Admissions', sizeLabel: 'PDF • 1.2 MB' },
      { title: 'NEP-UGCF & CBCS Syllabus Overview', category: 'Curriculum', sizeLabel: 'PDF • 890 KB' },
      { title: 'Internal Assessment & Exam Rules', category: 'Examination', sizeLabel: 'PDF • 310 KB' },
    ],
  },
  'admission-faqs': {
    badge: 'Helpdesk',
    title: 'Admission FAQs',
    subtitle: 'Common questions regarding undergraduate admissions at RCCSM College of Managements.',
    sections: [
      { heading: 'Admission Desk Support', body: 'Contact 6370584682 during office hours (Mon–Sat, 10:00 AM – 4:30 PM) for personalized guidance.' },
      { heading: 'Subject Combinations', body: 'Major, Minor, and Generic Elective combinations follow state higher education guidelines.' },
    ],
    faqs: [
      { q: 'Can students from Arts/Commerce apply for B.A. or B.Com.?', a: 'Yes, candidates who have passed +2 or equivalent may apply according to state admission rules.' },
      { q: 'Are scholarships supported?', a: 'Yes, eligible students are assisted with state and central scholarship portal verification.' },
    ],
  },
  'fee-information': {
    badge: 'Fee Structure',
    title: 'Fee Information',
    subtitle: 'Transparent admission, tuition, laboratory, and examination fee guidelines.',
    sections: [
      { heading: 'Fee Categories', body: 'Includes admission fee, annual tuition fee, laboratory fee (for science/CS practicals), and semester examination fees as notified by the college.' },
      { heading: 'Receipts & Scholarships', body: 'Official digital fee receipts are available inside the Student Portal upon payment verification.' },
    ],
  },
  'required-documents': {
    badge: 'Checklist',
    title: 'Required Documents for Admission',
    subtitle: 'Original and self-attested documents needed during verification.',
    sections: [
      {
        heading: 'Mandatory Certificates',
        body: 'Ensure all documents are ready prior to the verification date.',
        bullets: ['10th Board Certificate & Mark Sheet', '+2 Mark Sheet & Provisional Certificate', 'College Leaving Certificate (CLC)', 'Conduct Certificate & Migration Certificate (if applicable)'],
      },
      {
        heading: 'Supporting Records',
        body: 'Passport-size photographs, Aadhaar copy, and caste/income/residence certificates where applicable.',
      },
    ],
  },
  'syllabus-resources': {
    badge: 'Curriculum',
    title: 'Syllabus & Study Resources',
    subtitle: 'Course-wise NEP-UGCF and CBCS syllabus references across all departments.',
    sections: [
      { heading: 'Structured Tracks', body: 'Covers Major/Honours papers, Minor papers, Generic Electives, Ability Enhancement (AEC), and Skill Enhancement (SEC) courses.' },
      { heading: 'Digital Study Materials', body: 'Enrolled students can download lecture notes and practical manuals inside the Student Portal.' },
    ],
  },
  'admit-card': {
    badge: 'Examinations',
    title: 'Admit Card & Hall Ticket Information',
    subtitle: 'Guidelines for downloading and verifying semester examination admit cards.',
    sections: [
      { heading: 'Attendance & Clearance', body: 'Admit cards are issued subject to minimum attendance eligibility and examination form submission.' },
      { heading: 'Student Portal Access', body: 'Authorized hall tickets are made available through the Student Portal prior to examinations.' },
    ],
  },
  'internal-assessment': {
    badge: 'Evaluation',
    title: 'Internal Assessment Guidelines',
    subtitle: 'Continuous evaluation, assignments, and practical record assessment.',
    sections: [
      { heading: 'Assessment Schedule', body: 'Conducted by each department each semester prior to end-semester university examinations.' },
      { heading: 'Verification Workflow', body: 'Marks entered by faculty are reviewed by the Department Head and Examination Cell.' },
    ],
  },
};
