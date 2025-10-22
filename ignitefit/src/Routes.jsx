import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import HomeLandingPage from "pages/home-landing-page";
import ContactLocationPage from "pages/contact-location-page";
import TrainerProfilesPage from "pages/trainer-profiles-page";
import MembershipPricingPage from "pages/membership-pricing-page";
import ProgramDetailsPage from "pages/program-details-page";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<HomeLandingPage />} />
        <Route path="/home-landing-page" element={<HomeLandingPage />} />
        <Route path="/contact-location-page" element={<ContactLocationPage />} />
        <Route path="/trainer-profiles-page" element={<TrainerProfilesPage />} />
        <Route path="/membership-pricing-page" element={<MembershipPricingPage />} />
        <Route path="/program-details-page" element={<ProgramDetailsPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;