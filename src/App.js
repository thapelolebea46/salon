import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import PageWrapper from "./components/PageWrapper";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import Work from "./components/Work";
import ScrollToTop from "./components/ScrollToTop";
import ImageColumnGallery from "./components/ImageColumnGallery";
function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      

      <AnimatePresence mode="wait">
       
          <ScrollToTop/>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            }
          />
          <Route
            path="/about"
            element={
              <PageWrapper>
                <About />
              </PageWrapper>
            }
          />
          <Route
            path="/braids"
            element={
              <PageWrapper>
                <ImageColumnGallery type="braids" />
              </PageWrapper>
            }
          />
          <Route
            path="/nails"
            element={
              <PageWrapper>
                <ImageColumnGallery type="nails" />
              </PageWrapper>
            }
          />
          <Route
            path="/dreadlocks"
            element={
              <PageWrapper>
                <ImageColumnGallery type="dreadlocks" />
              </PageWrapper>
            }
          />
          <Route
            path="/makeup"
            element={
              <PageWrapper>
                <ImageColumnGallery type="makeup"/>
              </PageWrapper>
            }
          />{" "}
          <Route
            path="/booking"
            element={
              <PageWrapper>
                <Booking />
              </PageWrapper>
            }
          />
          <Route
            path="/frontals"
            element={
              <PageWrapper>
                <ImageColumnGallery type="frontals" />
              </PageWrapper>
            }
          />


          
          <Route
            path="/work/lerato"
            element={
              <PageWrapper>
                <Work stylist="lerato" />
              </PageWrapper>
            }
          />
          <Route
            path="/work/ayanda"
            element={
              <PageWrapper>
                <Work stylist="ayanda" />
              </PageWrapper>
            }
          />
          <Route
            path="/work/nomvula"
            element={
              <PageWrapper>
                <Work stylist="nomvula" />
              </PageWrapper>
            }
          />
          <Route
            path="/work/thandiwe"
            element={
              <PageWrapper>
                <Work stylist="thandiwe" />
              </PageWrapper>
            }
          />
          <Route
            path="/services"
            element={
              <PageWrapper>
                <Services />
              </PageWrapper>
            }
          />
          <Route
            path="/contact"
            element={
              <PageWrapper>
                <Contact />
              </PageWrapper>
            }
          />
          <Route
            path="*"
            element={
              <div style={{ padding: "60px 20px", textAlign: "center" }}>
                <h2>404 – Page Not Found</h2>
              </div>
            }
          />
        </Routes>
        
      </AnimatePresence>
      <Footer/>
    </>
  );
}

export default App;
