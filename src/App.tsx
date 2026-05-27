import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Routes, Route } from "react-router-dom";
import { store } from "@/store/store";
import FormModal from "@/components/form-modal";
import AccountsCentre from "@/components/AccountsCentre";

function HomePage() {
  const { isModalOpen } = store();
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className={`relative min-h-screen bg-white ${loading ? "overflow-hidden h-screen" : ""}`}>
      <AccountsCentre />

      {mounted && isModalOpen && <FormModal />}

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-white"
          >
            <div className="relative w-full h-full flex flex-col items-center justify-center bg-white">
              <div className="relative w-[500px] h-[500px] md:w-[800px] md:h-[800px]">
                <img
                  src="/loading-logo.gif"
                  alt="Loading..."
                  className="absolute inset-0 w-full h-full object-contain text-transparent"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
