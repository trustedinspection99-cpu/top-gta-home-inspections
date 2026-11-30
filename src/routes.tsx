import React, { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { blogPostsData } from './data/blogPosts';
import { locationData } from './data/locationData';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Outlet } from 'react-router-dom';
import { AuthContext, useAuthState } from '@/hooks/useAuth';
import ProtectedRoute from '@/components/ProtectedRoute';

function RootLayout() {
  const [queryClient] = React.useState(() => new QueryClient());
  const authState = useAuthState();

  return (
    <AuthContext.Provider value={authState}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <ScrollToTop />
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </TooltipProvider>
      </QueryClientProvider>
    </AuthContext.Provider>
  );
}

// Main Pages
const Index = lazy(() => import('./pages/Index'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Services = lazy(() => import('./pages/Services'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Locations = lazy(() => import('./pages/Locations'));
const LocationDetail = lazy(() => import('./pages/LocationDetail'));
const Booking = lazy(() => import('./pages/Booking'));
const Pricing = lazy(() => import('./pages/Pricing'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Service Pages
const PrePurchase = lazy(() => import('./pages/services/PrePurchase'));
const PreListing = lazy(() => import('./pages/services/PreListing'));
const NewConstruction = lazy(() => import('./pages/services/NewConstruction'));
const PreDeliveryInspection = lazy(() => import('./pages/services/PreDeliveryInspection'));
const Condo = lazy(() => import('./pages/services/Condo'));
const Commercial = lazy(() => import('./pages/services/Commercial'));
const RadonTesting = lazy(() => import('./pages/services/RadonTesting'));
const MoldInspection = lazy(() => import('./pages/services/MoldInspection'));
const AsbestosTesting = lazy(() => import('./pages/services/AsbestosTesting'));
const WETT = lazy(() => import('./pages/services/WETT'));
const ThermalImaging = lazy(() => import('./pages/services/ThermalImaging'));
const LeadPaintTesting = lazy(() => import('./pages/services/LeadPaintTesting'));
const WellWaterTesting = lazy(() => import('./pages/services/WellWaterTesting'));
// SewerScope removed — service discontinued
const SameDayInspection = lazy(() => import('./pages/services/SameDayInspection'));
const AirQuality = lazy(() => import('./pages/services/AirQuality'));
const DesignatedSubstanceSurvey = lazy(() => import('./pages/services/DesignatedSubstanceSurvey'));
const ContractorOversight = lazy(() => import('./pages/services/ContractorOversight'));
const ServiceCityPage = lazy(() => import('./pages/services/ServiceCityPage'));
const BlogCityPage = lazy(() => import('./pages/blog/BlogCityPage'));

// Portal Pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const SignupPage = lazy(() => import('./pages/auth/SignupPage'));
const RealtorSignupPage = lazy(() => import('./pages/auth/RealtorSignupPage'));
const HomeownerDashboard = lazy(() => import('./pages/dashboard/HomeownerDashboard'));
const ReportViewer = lazy(() => import('./pages/dashboard/ReportViewer'));
const SchedulePage = lazy(() => import('./pages/dashboard/SchedulePage'));
const ChecklistPage = lazy(() => import('./pages/dashboard/ChecklistPage'));
const RealtorDashboard = lazy(() => import('./pages/realtor/RealtorDashboard'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const NewJobPage = lazy(() => import('./pages/admin/NewJobPage'));
const ReportGeneratorPage = lazy(() => import('./pages/admin/ReportGeneratorPage'));
const WettReportPage = lazy(() => import('./pages/admin/WettReportPage'));
const AdminRealtorsPage = lazy(() => import('./pages/admin/AdminRealtorsPage'));
const OutreachPage = lazy(() => import('./pages/admin/OutreachPage'));
const SeoRankingsPage = lazy(() => import('./pages/admin/SeoRankingsPage'));
const AsadAnalyticsPage = lazy(() => import('./pages/admin/AsadAnalyticsPage'));
const TrustedRealtorsPage = lazy(() => import('./pages/TrustedRealtorsPage'));
const RealtorProfilePage = lazy(() => import('./pages/RealtorProfilePage'));

// AI visibility pages
const SampleReport = lazy(() => import('./pages/SampleReport'));
const OurPromise = lazy(() => import('./pages/OurPromise'));
const ForCondoBuyers = lazy(() => import('./pages/ForCondoBuyers'));
const ForInvestors = lazy(() => import('./pages/ForInvestors'));
const UrgentInspection = lazy(() => import('./pages/UrgentInspection'));
const ForFirstTimeBuyers = lazy(() => import('./pages/ForFirstTimeBuyers'));
const EnvironmentalScreening = lazy(() => import('./pages/EnvironmentalScreening'));
const BundledInspection = lazy(() => import('./pages/BundledInspection'));
const UltimateHomeHealthInspection = lazy(() => import('./pages/UltimateHomeHealthInspection'));
const WhatWeFind = lazy(() => import('./pages/WhatWeFind'));
const InsuranceInspection = lazy(() => import('./pages/services/InsuranceInspection'));
const TermiteInspection = lazy(() => import('./pages/services/TermiteInspection'));

// Public client-facing pages (no auth required)
const AgreementPage = lazy(() => import('./pages/AgreementPage'));
const ReportPortalPage = lazy(() => import('./pages/ReportPortalPage'));

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Index /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'services', element: <Services /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'blog/:blogSlug/:citySlug', element: <BlogCityPage /> },
      { path: 'testimonials', element: <Testimonials /> },
      { path: 'faq', element: <FAQ /> },
      { path: 'locations', element: <Locations /> },
      { path: 'locations/:slug', element: <LocationDetail /> },
      { path: 'booking', element: <Booking /> },
      { path: 'pricing', element: <Pricing /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'sitemap', element: <Sitemap /> },

      // Service Pages
      { path: 'services/pre-purchase', element: <PrePurchase /> },
      { path: 'services/pre-listing', element: <PreListing /> },
      { path: 'services/new-construction', element: <NewConstruction /> },
      { path: 'services/pdi-inspection', element: <PreDeliveryInspection /> },
      { path: 'services/condo', element: <Condo /> },
      { path: 'services/commercial', element: <Commercial /> },
      { path: 'services/radon-testing', element: <RadonTesting /> },
      { path: 'services/mold-inspection', element: <MoldInspection /> },
      { path: 'services/mould-inspection', element: <Navigate to="/services/mold-inspection" replace /> },
      { path: 'services/asbestos-testing', element: <AsbestosTesting /> },
      { path: 'services/wett', element: <WETT /> },
      { path: 'services/thermal-imaging', element: <ThermalImaging /> },
      { path: 'services/lead-paint-testing', element: <LeadPaintTesting /> },
      { path: 'services/well-water-testing', element: <WellWaterTesting /> },
      { path: 'services/sewer-scope', element: <Navigate to="/services/pre-purchase" replace /> },
      { path: 'services/air-quality', element: <AirQuality /> },
      { path: 'services/designated-substance-survey', element: <DesignatedSubstanceSurvey /> },
      { path: 'services/contractor-oversight', element: <ContractorOversight /> },
      { path: 'services/same-day-home-inspection', element: <SameDayInspection /> },
      { path: 'services/insurance-inspection', element: <InsuranceInspection /> },
      { path: 'services/insurance-home-inspection', element: <InsuranceInspection /> },
      { path: 'services/termite-inspection', element: <TermiteInspection /> },
      { path: 'services/:serviceSlug/:citySlug', element: <ServiceCityPage /> },

      // AI visibility / brand pages
      { path: 'sample-report', element: <SampleReport /> },
      { path: 'our-promise', element: <OurPromise /> },
      { path: 'for-condo-buyers', element: <ForCondoBuyers /> },
      { path: 'for-investors', element: <ForInvestors /> },
      { path: 'urgent-home-inspection', element: <UrgentInspection /> },
      { path: 'for-first-time-buyers', element: <ForFirstTimeBuyers /> },
      { path: 'environmental-screening', element: <EnvironmentalScreening /> },
      { path: 'bundled-inspection', element: <BundledInspection /> },
      { path: 'ultimate-home-health-inspection', element: <UltimateHomeHealthInspection /> },
      { path: 'what-we-find', element: <WhatWeFind /> },

      // Portal routes
      { path: 'login', element: <LoginPage /> },
      { path: 'reset-password', element: <ResetPasswordPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'signup/realtor', element: <RealtorSignupPage /> },
      { path: 'dashboard', element: <ProtectedRoute role="homeowner"><HomeownerDashboard /></ProtectedRoute> },
      { path: 'dashboard/reports/:id', element: <ProtectedRoute role={['homeowner', 'realtor']}><ReportViewer /></ProtectedRoute> },
      { path: 'dashboard/schedule', element: <ProtectedRoute role={['homeowner', 'realtor']}><SchedulePage /></ProtectedRoute> },
      { path: 'dashboard/checklist', element: <ProtectedRoute role={['homeowner', 'realtor']}><ChecklistPage /></ProtectedRoute> },
      { path: 'dashboard/book', element: <Navigate to="/dashboard" replace /> },
      { path: 'realtor-dashboard', element: <ProtectedRoute role="realtor"><RealtorDashboard /></ProtectedRoute> },
      { path: 'admin', element: <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute> },
      { path: 'admin/jobs/new', element: <ProtectedRoute role="admin"><NewJobPage /></ProtectedRoute> },
      { path: 'admin/jobs/:id/report', element: <ProtectedRoute role="admin"><ReportGeneratorPage /></ProtectedRoute> },
      { path: 'admin/jobs/:id/wett', element: <ProtectedRoute role="admin"><WettReportPage /></ProtectedRoute> },
      { path: 'admin/reports/:id', element: <ProtectedRoute role="admin"><ReportViewer /></ProtectedRoute> },
      { path: 'admin/realtors', element: <ProtectedRoute role="admin"><AdminRealtorsPage /></ProtectedRoute> },
      { path: 'admin/outreach', element: <ProtectedRoute role="admin"><OutreachPage /></ProtectedRoute> },
      { path: 'admin/seo', element: <ProtectedRoute role="admin"><SeoRankingsPage /></ProtectedRoute> },
      { path: 'admin/asad', element: <ProtectedRoute role="admin"><AsadAnalyticsPage /></ProtectedRoute> },
      { path: 'trusted-realtors', element: <TrustedRealtorsPage /> },
      { path: 'trusted-realtors/:slug', element: <RealtorProfilePage /> },

      // Public client-facing pages
      { path: 'agreement/:token', element: <AgreementPage /> },
      { path: 'report/:id', element: <ReportPortalPage /> },

      { path: '*', element: <NotFound /> },
    ],
  },
];

export default routes;
