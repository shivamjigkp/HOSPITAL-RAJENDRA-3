import React from 'react';
import { DemoHeroSlider } from '../components/home/DemoHeroSlider';
import { PeerlessUpdatesStrip } from '../components/home/PeerlessUpdatesStrip';
import { PeerlessStayStrongSection } from '../components/home/PeerlessStayStrongSection';
import { PeerlessAboutSection } from '../components/home/PeerlessAboutSection';
import { PeerlessPatientServicesSection } from '../components/home/PeerlessPatientServicesSection';
import { PeerlessFacilitiesSection } from '../components/home/PeerlessFacilitiesSection';
import { PeerlessConsultantsSection } from '../components/home/PeerlessConsultantsSection';
import { PeerlessCaseStudySection } from '../components/home/PeerlessCaseStudySection';
import { PeerlessTestimonialsSection } from '../components/home/PeerlessTestimonialsSection';
import { PeerlessBlogsSection } from '../components/home/PeerlessBlogsSection';
import { PeerlessContactSection } from '../components/home/PeerlessContactSection';

interface HomePageProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
  onOpenEnquiry?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenAppointment,
  onOpenEnquiry = () => {}
}) => {
  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. Full-Width Hero Slider with Text Overlay Card (Peerless <section class=\"banner\">) */}
      <DemoHeroSlider onOpenAppointment={onOpenAppointment} />

      {/* 2. Updates Marquee Ticker Strip (Peerless <section class=\"update\">) */}
      <PeerlessUpdatesStrip />

      {/* 3. Simple Process & Helpdesk (Peerless <section class=\"stay\">) */}
      <PeerlessStayStrongSection
        onOpenEnquiry={onOpenEnquiry}
        onOpenAppointment={() => onOpenAppointment()}
      />

      {/* 4. Welcome to Hospital / About Story (Peerless <section class=\"about\">) */}
      <PeerlessAboutSection />

      {/* 5. Why Choose Us / Patient Services 3-Cards (Peerless <section class=\"patient-service\">) */}
      <PeerlessPatientServicesSection onOpenAppointment={() => onOpenAppointment()} />

      {/* 6. Facilities for Patients / Split Image (Peerless <section class=\"international\">) */}
      <PeerlessFacilitiesSection />

      {/* 7. Doctors / Our Consultants Grid (Peerless <section class=\"consultant\">) */}
      <PeerlessConsultantsSection onOpenAppointment={onOpenAppointment} />

      {/* 8. Case Study / Infocus 2-Cards (Peerless <section class=\"case-study\">) */}
      <PeerlessCaseStudySection />

      {/* 9. Testimonials / Patient Speak (Peerless <section class=\"testimonial\">) */}
      <PeerlessTestimonialsSection />

      {/* 10. Keeping You Well / Recent Blogs (Peerless <section class=\"blog\">) */}
      <PeerlessBlogsSection />

      {/* 11. Reach Out to Us / Contact Form (Peerless <section class=\"reach\">) */}
      <PeerlessContactSection />

    </div>
  );
};
