import React, { useState } from "react";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import { NotesProvider } from "./context/NotesContext";
import Sidebar from "./components/Sidebar";
import NotesPage from "./pages/NotesPage";
import ArchivePage from "./pages/ArchivePage";
import TrashPage from "./pages/TrashPage";

function Layout() {
  const [activeTag, setActiveTag] = useState(null);

  const handleTagClick = (tag) => {
    setActiveTag((prev) => (prev === tag ? null : tag));
  };

  return (
    <div className="flex min-h-screen bg-cream font-body">
      <Sidebar activeTag={activeTag} onTagClick={handleTagClick} />

      <div className="ml-60 flex-1 flex flex-col min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <NotesPage activeTag={activeTag} onTagClick={handleTagClick} />
            }
          />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/trash" element={<TrashPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NotesProvider>
        <Layout />
      </NotesProvider>
    </BrowserRouter>
  );
}
