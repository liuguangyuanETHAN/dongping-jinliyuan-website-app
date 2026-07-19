import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import AppointmentSection from './components/AppointmentSection';
import ReportSection from './components/ReportSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';

// Modals
import GuidelinesModal from './components/GuidelinesModal';
import SuccessModal from './components/SuccessModal';
import ReportModal from './components/ReportModal';

// Shared Types & Static Data
import { Appointment } from './types';
import { SAMPLE_REPORT } from './data';
import { Phone, Calendar } from 'lucide-react';

export default function App() {
  // Modal toggle states
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Active submitted appointment record for the success dialog
  const [submittedAppointment, setSubmittedAppointment] = useState<Appointment | null>(null);

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of sticky navigation header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Form submit callback handler
  const handleBookingSuccess = (newBooking: Appointment) => {
    setSubmittedAppointment(newBooking);
    setIsSuccessOpen(true);
  };

  return (
    <div className="bg-background-dark text-white min-h-screen font-sans tech-grid selection:bg-primary selection:text-white">
      
      {/* Sticky Navigation Header */}
      <Navbar 
        onOpenGuidelines={() => setIsGuidelinesOpen(true)} 
        onOpenBooking={() => scrollToId('appointment')}
      />

      {/* Main Single-Screen Continuous Landing Modules */}
      <main className="pt-20 pb-20 md:pb-0">
        
        {/* Module 1: Hero Landing Showcase */}
        <HeroSection 
          onStartBooking={() => scrollToId('appointment')}
          onStartQuery={() => scrollToId('query')}
        />

        {/* Module 2: Core Services Category list */}
        <ServicesSection 
          onOpenGuidelines={() => setIsGuidelinesOpen(true)}
          onOpenBooking={() => scrollToId('appointment')}
        />

        {/* Module 3: Inspection Process Corridor */}
        <ProcessSection />

        {/* Module 4: Integrated Appointment Form & Realtime query */}
        <AppointmentSection 
          onSubmitSuccess={handleBookingSuccess}
        />

        {/* Module 5: Inline Diagnostic Report overview */}
        <ReportSection 
          onOpenReport={() => setIsReportOpen(true)}
        />

        {/* Module 6: Contacts & interactive layout map */}
        <ContactSection />

      </main>

      {/* Footer copyright section */}
      <FooterSection />

      {/* --- Responsive Mobile Floating Fixed Action Bar --- */}
      <div className="fixed bottom-0 left-0 w-full md:hidden bg-background-dark/95 backdrop-blur-md border-t border-outline-variant/15 p-3 flex gap-3 z-35 shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
        <a 
          href="tel:0538-2451066"
          className="flex-1 border border-outline hover:bg-white/5 text-white font-bold py-3 text-center text-xs flex items-center justify-center gap-1.5 transition-colors"
        >
          <Phone className="w-4 h-4 text-primary" />
          电话咨询
        </a>
        <button 
          onClick={() => scrollToId('appointment')}
          className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3 text-center text-xs flex items-center justify-center gap-1.5 transition-all active:scale-98"
        >
          <Calendar className="w-4 h-4" />
          立即预约检测
        </button>
      </div>

      {/* --- Popup Modals overlay --- */}
      
      {/* 1. Guidelines Modal (办事指南) */}
      <GuidelinesModal 
        isOpen={isGuidelinesOpen} 
        onClose={() => setIsGuidelinesOpen(false)} 
      />

      {/* 2. Success Feedback Modal (预约成功) */}
      <SuccessModal 
        isOpen={isSuccessOpen} 
        appointmentData={submittedAppointment}
        onClose={() => setIsSuccessOpen(false)} 
      />

      {/* 3. Detailed Inspection Report modal (完整安全检测报告) */}
      <ReportModal 
        isOpen={isReportOpen} 
        reportData={SAMPLE_REPORT} 
        onClose={() => setIsReportOpen(false)} 
      />

    </div>
  );
}
