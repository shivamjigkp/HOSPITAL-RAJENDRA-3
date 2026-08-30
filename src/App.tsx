import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import { TopUtilityBar } from './components/layout/TopUtilityBar';
import { Navbar } from './components/layout/Navbar';
import { MainFooter } from './components/layout/MainFooter';
import { FloatingElements } from './components/common/FloatingElements';
import { BookAppointmentModal } from './components/common/BookAppointmentModal';
import { QuickEnquiryModal } from './components/common/QuickEnquiryModal';

// Pages
import { HomePage } from './pages/HomePage';
import { HospitalsPage } from './pages/HospitalsPage';
import { HospitalDetailPage } from './pages/HospitalDetailPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { DoctorDetailPage } from './pages/DoctorDetailPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { InternationalPatientsPage } from './pages/InternationalPatientsPage';
import { HealthCheckupPage } from './pages/HealthCheckupPage';
import { DemoLabPage } from './pages/DemoLabPage';
import { DemoHomePage } from './pages/DemoHomePage';
import { AcademicsPage } from './pages/AcademicsPage';
import { BlogsPage } from './pages/BlogsPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { AwardsPage } from './pages/AwardsPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { MyReportsPage } from './pages/MyReportsPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { LegalPage } from './pages/LegalPage';
import { GalleryPage } from './pages/GalleryPage';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
}

export function App() {
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<string | undefined>(undefined);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);

  const handleOpenAppointment = (deptId?: string, docId?: string) => {
    setSelectedSpecialtyId(deptId);
    setSelectedDoctorId(docId);
    setAppointmentModalOpen(true);
  };

  const handleCloseAppointment = () => {
    setAppointmentModalOpen(false);
    setSelectedSpecialtyId(undefined);
    setSelectedDoctorId(undefined);
  };

  const handleOpenEnquiry = () => {
    setEnquiryModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setEnquiryModalOpen(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800 antialiased selection:bg-[#28B8B2] selection:text-white">
        
        {/* 1. Slim Teal Top Utility Bar */}
        <TopUtilityBar />

        {/* 2. Large White Header Navigation with Navy & Orange CTAs */}
        <Navbar 
          onOpenAppointment={handleOpenAppointment}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {/* 3. Multi-Page Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenAppointment={handleOpenAppointment} onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/hospitals" element={<HospitalsPage />} />
            <Route path="/hospitals/:slug" element={<HospitalDetailPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/doctors" element={<DoctorsPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/doctors/:slug" element={<DoctorDetailPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route path="/treatments/:slug" element={<TreatmentDetailPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/international-patients" element={<InternationalPatientsPage onOpenAppointment={() => handleOpenAppointment()} />} />
            <Route path="/health-checkup" element={<HealthCheckupPage onOpenAppointment={() => handleOpenAppointment()} />} />
            <Route path="/demo-lab" element={<DemoLabPage />} />
            <Route path="/demo-home" element={<DemoHomePage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage onOpenAppointment={() => handleOpenAppointment()} />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/my-reports" element={<MyReportsPage />} />
            <Route path="/book-an-appointment" element={<BookAppointmentPage />} />
            <Route path="/privacy-policy" element={<LegalPage />} />
            <Route path="/terms" element={<LegalPage />} />
            <Route path="*" element={<HomePage onOpenAppointment={handleOpenAppointment} onOpenEnquiry={handleOpenEnquiry} />} />
          </Routes>
        </main>

        {/* 4. Large Dark Navy Multi-Column Footer */}
        <MainFooter />

        {/* 5. Floating Actions (Left Emergency, Floating Call, WhatsApp, Quick Enquiry, Scroll Top) */}
        <FloatingElements
          onOpenEnquiry={handleOpenEnquiry}
          onOpenAppointment={() => handleOpenAppointment()}
        />

        {/* 6. Global Modals */}
        <BookAppointmentModal
          isOpen={appointmentModalOpen}
          onClose={handleCloseAppointment}
          initialSpecialityId={selectedSpecialtyId}
          initialDoctorId={selectedDoctorId}
        />

        <QuickEnquiryModal
          isOpen={enquiryModalOpen}
          onClose={handleCloseEnquiry}
        />
      </div>
    </Router>
  );
}

export default App;


