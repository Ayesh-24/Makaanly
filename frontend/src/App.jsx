import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { getLang, setLang } from "./i18n";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProperty from "./pages/AddProperty";
import MyEnquiries from "./pages/MyEnquiries";
import Saved from "./pages/Saved";

function Shell({ lang, onLang }) {
  const { pathname } = useLocation();
  const bare = pathname === "/login" || pathname === "/register";
  return (
    <div dir={lang === "ur" ? "rtl" : "ltr"} className={`flex min-h-screen flex-col ${bare ? "" : "pb-24 md:pb-0"}`}>
      {!bare && <Navbar lang={lang} onLang={onLang} />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/properties" element={<Properties lang={lang} />} />
          <Route path="/properties/:id" element={<PropertyDetail lang={lang} />} />
          <Route path="/login" element={<Login lang={lang} />} />
          <Route path="/register" element={<Register lang={lang} />} />
          <Route path="/add-property" element={<AddProperty lang={lang} />} />
          <Route path="/my-enquiries" element={<MyEnquiries lang={lang} />} />
          <Route path="/saved" element={<Saved lang={lang} />} />
        </Routes>
      </div>
      {!bare && <Footer lang={lang} />}
      {!bare && <BottomNav lang={lang} />}
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState(getLang());

  function changeLang(next) {
    setLang(next);
    setLangState(next);
  }

  return (
    <BrowserRouter>
      <Shell lang={lang} onLang={changeLang} />
    </BrowserRouter>
  );
}
