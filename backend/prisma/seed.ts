import { PrismaClient, DepartmentType, CourseLevel, NoticeScope, SubjectCategory } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding RCCSM College of Managements ERP database...');

  const institution = await prisma.institution.upsert({
    where: { code: 'RCCSM-GANIA' },
    update: {},
    create: {
      name: 'RCCSM College of Managements',
      shortName: 'RCCSM College of Managements',
      code: 'RCCSM-GANIA',
      address: 'Nayagarh, Odisha, India',
      district: 'Nayagarh',
      state: 'Odisha',
      country: 'India',
      email: 'rccsm@gmail.com',
      phone: '6370584682',
    },
  });

  await prisma.campus.upsert({
    where: {
      institutionId_code: {
        institutionId: institution.id,
        code: 'MAIN-NAYAGARH',
      },
    },
    update: {},
    create: {
      institutionId: institution.id,
      name: 'Nayagarh Main Campus, Nayagarh',
      code: 'MAIN-NAYAGARH',
      address: 'Nayagarh, Odisha',
      isMain: true,
    },
  });

  const session = await prisma.academicSession.upsert({
    where: {
      institutionId_name: {
        institutionId: institution.id,
        name: '2025-2026',
      },
    },
    update: {},
    create: {
      institutionId: institution.id,
      name: '2025-2026',
      framework: 'NEP-UGCF',
      startDate: new Date('2025-07-01'),
      endDate: new Date('2026-06-30'),
      isCurrent: true,
    },
  });

  const roleDefs = [
    { name: 'SUPER_ADMIN', displayName: 'Super Administrator', description: 'Complete institutional control' },
    { name: 'DEPARTMENT_ADMIN', displayName: 'Department Administrator', description: 'Department-scoped administration' },
    { name: 'FACULTY', displayName: 'Faculty Member', description: 'Teaching, attendance, and internal marks entry' },
    { name: 'STUDENT', displayName: 'Student', description: 'Student portal access' },
    { name: 'ADMISSION_ADMIN', displayName: 'Admission Administrator', description: 'Admissions & merit list management' },
    { name: 'EXAM_CONTROLLER', displayName: 'Examination Admin', description: 'Exam schedules, moderation, and reports' },
    { name: 'FINANCE_ADMIN', displayName: 'Accounts & Finance Admin', description: 'Fees, invoices, receipts, and reports' },
    { name: 'HR_ADMIN', displayName: 'HR & Payroll Admin', description: 'Employees, leave, and payroll' },
    { name: 'LIBRARY_ADMIN', displayName: 'Library Admin', description: 'Book inventory and circulation' },
    { name: 'IQAC_ADMIN', displayName: 'IQAC / NAAC Admin', description: 'Quality assurance and NAAC records' },
    { name: 'CMS_ADMIN', displayName: 'Website CMS Admin', description: 'Public website pages, notices, and SEO' },
  ];

  const roles: Record<string, { id: string }> = {};
  for (const r of roleDefs) {
    roles[r.name] = await prisma.role.upsert({
      where: { name: r.name },
      update: { displayName: r.displayName, description: r.description },
      create: r,
    });
  }

  const deptDefs: Array<{ name: string; slug: string; code: string; type: DepartmentType; hodName: string }> = [
    { name: 'Botany', slug: 'botany', code: 'BOT', type: 'SCIENCE', hodName: 'Head of Department (Botany)' },
    { name: 'Physics', slug: 'physics', code: 'PHY', type: 'SCIENCE', hodName: 'Head of Department (Physics)' },
    { name: 'Chemistry', slug: 'chemistry', code: 'CHEM', type: 'SCIENCE', hodName: 'Head of Department (Chemistry)' },
    { name: 'Zoology', slug: 'zoology', code: 'ZOO', type: 'SCIENCE', hodName: 'Head of Department (Zoology)' },
    { name: 'Mathematics', slug: 'mathematics', code: 'MATH', type: 'SCIENCE', hodName: 'Head of Department (Mathematics)' },
    { name: 'Computer Science', slug: 'computer-science', code: 'CS', type: 'COMPUTER_APPLICATIONS', hodName: 'Head of Department (CS)' },
    { name: 'English', slug: 'english', code: 'ENG', type: 'ARTS', hodName: 'Head of Department (English)' },
    { name: 'Odia', slug: 'odia', code: 'ODIA', type: 'ARTS', hodName: 'Head of Department (Odia)' },
    { name: 'History', slug: 'history', code: 'HIST', type: 'ARTS', hodName: 'Head of Department (History)' },
    { name: 'Political Science', slug: 'political-science', code: 'POL', type: 'ARTS', hodName: 'Head of Department (Pol. Science)' },
    { name: 'Economics', slug: 'economics', code: 'ECON', type: 'ARTS', hodName: 'Head of Department (Economics)' },
    { name: 'Commerce', slug: 'commerce', code: 'COM', type: 'COMMERCE', hodName: 'Head of Department (Commerce)' },
  ];

  const departments: Record<string, { id: string; slug: string }> = {};
  for (const d of deptDefs) {
    departments[d.slug] = await prisma.department.upsert({
      where: {
        institutionId_slug: {
          institutionId: institution.id,
          slug: d.slug,
        },
      },
      update: {},
      create: {
        institutionId: institution.id,
        name: d.name,
        slug: d.slug,
        code: d.code,
        type: d.type,
        hodName: d.hodName,
        description: `Department of ${d.name} at RCCSM College of Managements.`,
      },
    });
  }

  const bscCourse = await prisma.course.upsert({
    where: {
      institutionId_code: {
        institutionId: institution.id,
        code: 'BSC-HONS',
      },
    },
    update: {},
    create: {
      institutionId: institution.id,
      name: 'Bachelor of Science (B.Sc. Honours / Major)',
      code: 'BSC-HONS',
      stream: 'Science',
      level: CourseLevel.UG_BSC,
      durationYears: 3,
      description: 'Undergraduate Science degree programme under NEP/CBCS guidelines.',
    },
  });

  await prisma.course.upsert({
    where: {
      institutionId_code: {
        institutionId: institution.id,
        code: 'BA-HONS',
      },
    },
    update: {},
    create: {
      institutionId: institution.id,
      name: 'Bachelor of Arts (B.A. Honours / Major)',
      code: 'BA-HONS',
      stream: 'Arts',
      level: CourseLevel.UG_BA,
      durationYears: 3,
      description: 'Undergraduate Arts & Humanities degree programme.',
    },
  });

  await prisma.course.upsert({
    where: {
      institutionId_code: {
        institutionId: institution.id,
        code: 'BCOM-HONS',
      },
    },
    update: {},
    create: {
      institutionId: institution.id,
      name: 'Bachelor of Commerce (B.Com. Honours / Major)',
      code: 'BCOM-HONS',
      stream: 'Commerce',
      level: CourseLevel.UG_BCOM,
      durationYears: 3,
      description: 'Undergraduate Commerce & Accounting degree programme.',
    },
  });

  const batch = await prisma.batch.upsert({
    where: {
      courseId_name: {
        courseId: bscCourse.id,
        name: 'B.Sc. 2025-28 Batch',
      },
    },
    update: {},
    create: {
      courseId: bscCourse.id,
      academicSessionId: session.id,
      name: 'B.Sc. 2025-28 Batch',
      admissionYear: 2025,
    },
  });

  await prisma.subject.upsert({
    where: {
      departmentId_code: {
        departmentId: departments['physics'].id,
        code: 'PHY-MJ-101',
      },
    },
    update: {},
    create: {
      departmentId: departments['physics'].id,
      courseId: bscCourse.id,
      name: 'Mathematical Physics & Mechanics',
      code: 'PHY-MJ-101',
      category: SubjectCategory.MAJOR,
      credits: 4,
      semesterNum: 1,
      hasPractical: true,
    },
  });

  await prisma.subject.upsert({
    where: {
      departmentId_code: {
        departmentId: departments['botany'].id,
        code: 'BOT-MJ-101',
      },
    },
    update: {},
    create: {
      departmentId: departments['botany'].id,
      courseId: bscCourse.id,
      name: 'Microbiology & Phycology',
      code: 'BOT-MJ-101',
      category: SubjectCategory.MAJOR,
      credits: 4,
      semesterNum: 1,
      hasPractical: true,
    },
  });

  const devPasswordHash = await bcrypt.hash('DevSeed@2025!', 10);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@rccsm.local' },
    update: {},
    create: {
      institutionId: institution.id,
      email: 'superadmin@rccsm.local',
      passwordHash: devPasswordHash,
      firstName: 'System',
      lastName: 'Administrator',
      phone: '6370584682',
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: superAdmin.id, roleId: roles['SUPER_ADMIN'].id } },
    update: {},
    create: { userId: superAdmin.id, roleId: roles['SUPER_ADMIN'].id },
  });

  const physicsAdmin = await prisma.user.upsert({
    where: { email: 'physics.admin@rccsm.local' },
    update: {},
    create: {
      institutionId: institution.id,
      email: 'physics.admin@rccsm.local',
      passwordHash: devPasswordHash,
      firstName: 'Physics',
      lastName: 'Coordinator',
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: physicsAdmin.id, roleId: roles['DEPARTMENT_ADMIN'].id } },
    update: {},
    create: { userId: physicsAdmin.id, roleId: roles['DEPARTMENT_ADMIN'].id },
  });

  await prisma.departmentAdminAssignment.upsert({
    where: { userId_departmentId: { userId: physicsAdmin.id, departmentId: departments['physics'].id } },
    update: {},
    create: {
      userId: physicsAdmin.id,
      departmentId: departments['physics'].id,
      canEdit: true,
      canManageAttendance: true,
      canManageExams: true,
      canPublishNotices: true,
    },
  });

  const facultyUser = await prisma.user.upsert({
    where: { email: 'faculty.physics@rccsm.local' },
    update: {},
    create: {
      institutionId: institution.id,
      email: 'faculty.physics@rccsm.local',
      passwordHash: devPasswordHash,
      firstName: 'Satyajit',
      lastName: 'Behera',
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: facultyUser.id, roleId: roles['FACULTY'].id } },
    update: {},
    create: { userId: facultyUser.id, roleId: roles['FACULTY'].id },
  });

  await prisma.faculty.upsert({
    where: { employeeCode: 'RCCSM-FAC-001' },
    update: {},
    create: {
      userId: facultyUser.id,
      departmentId: departments['physics'].id,
      employeeCode: 'RCCSM-FAC-001',
      designation: 'Lecturer in Physics',
      qualification: 'M.Sc., M.Phil. (Physics)',
      experienceYrs: 8,
    },
  });

  const studentUser = await prisma.user.upsert({
    where: { email: 'student.bsc@rccsm.local' },
    update: {},
    create: {
      institutionId: institution.id,
      email: 'student.bsc@rccsm.local',
      passwordHash: devPasswordHash,
      firstName: 'Subham',
      lastName: 'Nayak',
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: studentUser.id, roleId: roles['STUDENT'].id } },
    update: {},
    create: { userId: studentUser.id, roleId: roles['STUDENT'].id },
  });

  await prisma.student.upsert({
    where: { registrationNo: 'RCCSM-BSC-2025-001' },
    update: {},
    create: {
      userId: studentUser.id,
      departmentId: departments['physics'].id,
      courseId: bscCourse.id,
      batchId: batch.id,
      registrationNo: 'RCCSM-BSC-2025-001',
      rollNumber: 'BS25-001',
    },
  });

  const existingNotices = await prisma.notice.count({ where: { institutionId: institution.id } });
  if (existingNotices === 0) {
    await prisma.notice.createMany({
      data: [
        {
          institutionId: institution.id,
          createdById: superAdmin.id,
          title: 'UG Admission & Academic Calendar 2025-26 — B.A. / B.Sc. / B.Com.',
          content: 'Admission guidelines and orientation schedule for first-year degree students at Nayagarh Campus, Nayagarh.',
          scope: NoticeScope.PUBLIC,
          isPinned: true,
        },
        {
          institutionId: institution.id,
          departmentId: departments['physics'].id,
          createdById: physicsAdmin.id,
          title: 'Semester I Physics Practical Batch Allocation',
          content: 'B.Sc. Physics Honours students are notified to check their laboratory batch schedule.',
          scope: NoticeScope.DEPARTMENT,
          isPinned: false,
        },
      ],
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
