import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";

const Portfolio = lazy(() => import("./pages/Portfolio").then(module => ({ default: module.Portfolio })));
const ResumeBuilder = lazy(() => import("./pages/ResumeBuilder").then(module => ({ default: module.ResumeBuilder })));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails").then(module => ({ default: module.ProjectDetails })));

import { SplashCursor } from "./components/SplashCursor";
import { Aurora } from "./components/Aurora";
import { AIChatbot } from "./components/AIChatbot";

import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300 flex flex-col relative">
      <Aurora />
      <SplashCursor />
      <AIChatbot />
      <Helmet>
        <title>AntiGravity | Portfolio & Resume Builder</title>
        <meta name="description" content="A premium portfolio and AI-powered resume builder." />
      </Helmet>

      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<Loader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                    <Portfolio />
                  </motion.div>
                }
              />
              <Route
                path="/resume-builder"
                element={
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                    <ResumeBuilder />
                  </motion.div>
                }
              />
              <Route
                path="/projects/:id"
                element={
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                    <ProjectDetails />
                  </motion.div>
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
