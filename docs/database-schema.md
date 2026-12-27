# Database Schema Overview

Defined in `backend/prisma/schema.prisma`:

- **Institution & Structure**: `Institution`, `Campus`, `AcademicSession`, `Department`
- **Identity & RBAC**: `User`, `Role`, `Permission`, `RolePermission`, `UserRole`, `DepartmentAdminAssignment`, `LoginSession`, `AuditLog`
- **Academics**: `Course`, `Batch`, `Semester`, `Subject`
- **People**: `Student`, `Guardian`, `Faculty`, `FacultyAssignment`
- **Operations**: `AttendanceSession`, `AttendanceRecord`, `Exam`, `ExamSubject`, `Mark`, `Result`
- **Finance & Admissions**: `FeeStructure`, `Invoice`, `Payment`, `AdmissionApplication`
- **Communication & CMS**: `Notice`, `Event`, `CmsPage`, `Notification`, `SupportTicket`
