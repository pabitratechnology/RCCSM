import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/website/HomePage';
import { AboutPage } from './pages/website/AboutPage';
import { CoursesPage } from './pages/website/CoursesPage';
import { ContactPage } from './pages/website/ContactPage';
import { DepartmentPublicPage } from './pages/website/DepartmentPublicPage';
import { EditorialPage } from './pages/website/EditorialPage';
import {
  DepartmentsDirectoryPage,
  EventsPage,
  FacultyDirectoryPage,
  ResultsNoticesPage,
} from './pages/website/DirectoryPage';
import { GalleryPage } from './pages/website/GalleryPage';
import { CalendarPage } from './pages/website/CalendarPage';
import { FacultyProfilePage } from './pages/website/FacultyProfilePage';
import { PUBLIC_EDITORIAL_PAGES } from './data/publicPagesConfig';
import { LoginPage } from './pages/auth/LoginPage';
import { SuperAdminDashboard } from './pages/super-admin/SuperAdminDashboard';
import { DepartmentDashboard } from './pages/department-admin/DepartmentDashboard';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { FacultyDashboard } from './pages/faculty/FacultyDashboard';
import { AdditionalPortalDashboard } from './pages/portals/AdditionalPortalDashboard';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Public College Website (All 34 Sitemap Routes) */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/departments" element={<DepartmentsDirectoryPage />} />
                <Route path="/departments/:slug" element={<DepartmentPublicPage />} />
                <Route path="/faculty-directory" element={<FacultyDirectoryPage />} />
                <Route path="/faculty-directory/:id" element={<FacultyProfilePage />} />
                <Route path="/results-notices" element={<ResultsNoticesPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/academic-calendar" element={<CalendarPage />} />

                {Object.entries(PUBLIC_EDITORIAL_PAGES).map(([slug, config]) => (
                  <Route
                    key={slug}
                    path={`/${slug}`}
                    element={<EditorialPage config={config} />}
                  />
                ))}
              </Route>

              {/* Authentication Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/super-admin/login"
                element={
                  <LoginPage
                    portalTitle="Super Admin Master Login"
                    portalSubtitle="Centralized control for RCCSM College of Managements"
                  />
                }
              />
              <Route
                path="/student/login"
                element={
                  <LoginPage
                    portalTitle="Student Portal Login"
                    portalSubtitle="Access your attendance, timetable, results & fee receipts"
                  />
                }
              />

              {/* Core ERP Portals */}
              <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
              <Route path="/department/:slug/dashboard" element={<DepartmentDashboard />} />
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/faculty/dashboard" element={<FacultyDashboard />} />

              {/* All 11 Additional Administrative & Parent Portals */}
              <Route path="/portal/admission" element={<AdditionalPortalDashboard portalType="admission" />} />
              <Route path="/portal/examination" element={<AdditionalPortalDashboard portalType="examination" />} />
              <Route path="/portal/finance" element={<AdditionalPortalDashboard portalType="finance" />} />
              <Route path="/portal/hr" element={<AdditionalPortalDashboard portalType="hr" />} />
              <Route path="/portal/library" element={<AdditionalPortalDashboard portalType="library" />} />
              <Route path="/portal/hostel" element={<AdditionalPortalDashboard portalType="hostel" />} />
              <Route path="/portal/transport" element={<AdditionalPortalDashboard portalType="transport" />} />
              <Route path="/portal/iqac" element={<AdditionalPortalDashboard portalType="iqac" />} />
              <Route path="/portal/naac" element={<AdditionalPortalDashboard portalType="naac" />} />
              <Route path="/portal/cms" element={<AdditionalPortalDashboard portalType="cms" />} />
              <Route path="/portal/parent" element={<AdditionalPortalDashboard portalType="parent" />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
