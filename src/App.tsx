import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { store } from "@/store/store";
import FormModal from "@/components/form-modal";
import AccountsCentre from "@/components/AccountsCentre";

function HomePage() {
  const { isModalOpen } = store();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative min-h-screen bg-white">
      <AccountsCentre />

      {mounted && isModalOpen && <FormModal />}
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
