/*
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminProtectedRoute from './components/AdminProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Industries from './pages/Industries';
import Fleet from './pages/Fleet';
import QualitySafety from './pages/QualitySafety';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import PartnerLanding from './pages/PartnerLanding';
import EnquireTransport from './pages/EnquireTransport';
import EnquireStorage from './pages/EnquireStorage';
import RoleSelect from './pages/RoleSelect';
import ResumeDraft from './pages/ResumeDraft';
import SectionA from './pages/SectionA';
import SectionB from './pages/SectionB';
import SectionC from './pages/SectionC';
import SectionD from './pages/SectionD';
import Review from './pages/Review';
import Success from './pages/Success';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminSubmissions from './pages/admin/AdminSubmissions';
import AdminSubmissionDetail from './pages/admin/AdminSubmissionDetail';
import AdminExpiryDashboard from './pages/admin/AdminExpiryDashboard';
import AdminTransportEnquiries from './pages/admin/AdminTransportEnquiries';
import AdminStorageEnquiries from './pages/admin/AdminStorageEnquiries';

export default function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/quality-safety" element={<QualitySafety />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/partner" element={<PartnerLanding />} />
          <Route path="/enquire/transport" element={<EnquireTransport />} />
          <Route path="/enquire/storage" element={<EnquireStorage />} />
          <Route path="/register" element={<RoleSelect />} />
          <Route path="/resume" element={<ResumeDraft />} />
          <Route path="/register/basic-details" element={<SectionA />} />
          <Route path="/register/role-details" element={<SectionB />} />
          <Route path="/register/documents" element={<SectionC />} />
          <Route path="/register/declaration" element={<SectionD />} />
          <Route path="/register/review" element={<Review />} />
          <Route path="/success" element={<Success />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route index element={<AdminSubmissions />} />
            <Route path="submissions/:id" element={<AdminSubmissionDetail />} />
            <Route path="expiry" element={<AdminExpiryDashboard />} />
            <Route path="enquiries/transport" element={<AdminTransportEnquiries />} />
            <Route path="enquiries/storage" element={<AdminStorageEnquiries />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </>
  );
}
*/
/*
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import AdminProtectedRoute from './components/AdminProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Industries from './pages/Industries';
import Fleet from './pages/Fleet';
import QualitySafety from './pages/QualitySafety';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import PartnerLanding from './pages/PartnerLanding';
import EnquireTransport from './pages/EnquireTransport';
import EnquireStorage from './pages/EnquireStorage';
import RoleSelect from './pages/RoleSelect';
import ResumeDraft from './pages/ResumeDraft';
import SectionA from './pages/SectionA';
import SectionB from './pages/SectionB';
import SectionC from './pages/SectionC';
import SectionD from './pages/SectionD';
import Review from './pages/Review';
import Success from './pages/Success';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminSubmissions from './pages/admin/AdminSubmissions';
import AdminSubmissionDetail from './pages/admin/AdminSubmissionDetail';
import AdminExpiryDashboard from './pages/admin/AdminExpiryDashboard';
import AdminTransportEnquiries from './pages/admin/AdminTransportEnquiries';
import AdminStorageEnquiries from './pages/admin/AdminStorageEnquiries';

export default function App() {
  return (
    <div className="app-shell">
      
      <AnimatedBackground />

      
      <div className="app-content">
        <Header />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/quality-safety" element={<QualitySafety />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/partner" element={<PartnerLanding />} />
            <Route path="/enquire/transport" element={<EnquireTransport />} />
            <Route path="/enquire/storage" element={<EnquireStorage />} />
            <Route path="/register" element={<RoleSelect />} />
            <Route path="/resume" element={<ResumeDraft />} />
            <Route path="/register/basic-details" element={<SectionA />} />
            <Route path="/register/role-details" element={<SectionB />} />
            <Route path="/register/documents" element={<SectionC />} />
            <Route path="/register/declaration" element={<SectionD />} />
            <Route path="/register/review" element={<Review />} />
            <Route path="/success" element={<Success />} />

            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin"
              element={
                <AdminProtectedRoute>
                  <AdminLayout />
                </AdminProtectedRoute>
              }
            >
              <Route index element={<AdminSubmissions />} />
              <Route path="submissions/:id" element={<AdminSubmissionDetail />} />
              <Route path="expiry" element={<AdminExpiryDashboard />} />
              <Route path="enquiries/transport" element={<AdminTransportEnquiries />} />
              <Route path="enquiries/storage" element={<AdminStorageEnquiries />} />
            </Route>
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}
*/





import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollToTop from './components/ScrollToTop';
import AdminProtectedRoute from './components/AdminProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Industries from './pages/Industries';
import Fleet from './pages/Fleet';
import QualitySafety from './pages/QualitySafety';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import PartnerLanding from './pages/PartnerLanding';
import EnquireTransport from './pages/EnquireTransport';
import EnquireStorage from './pages/EnquireStorage';
import RoleSelect from './pages/RoleSelect';
import ResumeDraft from './pages/ResumeDraft';
import SectionA from './pages/SectionA';
import SectionB from './pages/SectionB';
import SectionC from './pages/SectionC';
import SectionD from './pages/SectionD';
import Review from './pages/Review';
import Success from './pages/Success';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminSubmissions from './pages/admin/AdminSubmissions';
import AdminSubmissionDetail from './pages/admin/AdminSubmissionDetail';
import AdminExpiryDashboard from './pages/admin/AdminExpiryDashboard';
import AdminTransportEnquiries from './pages/admin/AdminTransportEnquiries';
import AdminStorageEnquiries from './pages/admin/AdminStorageEnquiries';

export default function App() {
  return (
    <div className="app-shell">
      
      <AnimatedBackground />

      
      <div className="app-content">

        
        <ScrollToTop />

        <Header />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/quality-safety" element={<QualitySafety />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/partner" element={<PartnerLanding />} />
            <Route path="/enquire/transport" element={<EnquireTransport />} />
            <Route path="/enquire/storage" element={<EnquireStorage />} />
            <Route path="/register" element={<RoleSelect />} />
            <Route path="/resume" element={<ResumeDraft />} />
            <Route path="/register/basic-details" element={<SectionA />} />
            <Route path="/register/role-details" element={<SectionB />} />
            <Route path="/register/documents" element={<SectionC />} />
            <Route path="/register/declaration" element={<SectionD />} />
            <Route path="/register/review" element={<Review />} />
            <Route path="/success" element={<Success />} />

            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin"
              element={
                <AdminProtectedRoute>
                  <AdminLayout />
                </AdminProtectedRoute>
              }
            >
              <Route index element={<AdminSubmissions />} />
              <Route path="submissions/:id" element={<AdminSubmissionDetail />} />
              <Route path="expiry" element={<AdminExpiryDashboard />} />
              <Route path="enquiries/transport" element={<AdminTransportEnquiries />} />
              <Route path="enquiries/storage" element={<AdminStorageEnquiries />} />
            </Route>
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}
