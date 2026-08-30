import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { QuickActionCards } from '../components/home/QuickActionCards';
import { ExcellenceOverview } from '../components/home/ExcellenceOverview';
import { DepartmentGrid } from '../components/home/DepartmentGrid';
import { SpecialFacilities } from '../components/home/SpecialFacilities';
import { FeaturedDoctors } from '../components/home/FeaturedDoctors';
import { HealthPackagesPreview } from '../components/home/HealthPackagesPreview';
import { TestimonialsCarousel } from '../components/home/TestimonialsCarousel';
import { LatestBlogs } from '../components/home/LatestBlogs';

interface HomeProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenAppointment }) => {
  return (
    <div className="space-y-0">
      <HeroSlider onOpenAppointment={() => onOpenAppointment()} />
      <QuickActionCards onOpenAppointment={() => onOpenAppointment()} />
      <ExcellenceOverview />
      <DepartmentGrid />
      <SpecialFacilities />
      <FeaturedDoctors onOpenAppointment={onOpenAppointment} />
      <HealthPackagesPreview onOpenAppointment={() => onOpenAppointment()} />
      <TestimonialsCarousel />
      <LatestBlogs />
    </div>
  );
};