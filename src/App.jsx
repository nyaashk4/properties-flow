import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FavoritesPage from "./pages/FavoritesPage";
import Navbar from "./components/NavBar";
import PropertyPage from "./pages/PropertyPage";
import { FilterProvider } from "./context/FilterContext";
import NotFoundPage from "./pages/NotFoundPage";
import Footer from "./components/Footer";
import Contacts from "./pages/Contacts";
import About from "./pages/About";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import RequireAuth from "./components/RequireAuth";
import ScrollToTop from "./components/ScrollToTop";
import AddProperty from "./pages/AddProperty";
import ComparePage from "./pages/ComparePage";
import CompareBar from "./components/CompareBar";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <FilterProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties/:id" element={<PropertyPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
          <Route
            path="/add-property"
            element={
              <RequireAuth>
                <AddProperty />
              </RequireAuth>
            }
          />
          <Route
            path="/edit-property/:id"
            element={
              <RequireAuth>
                <AddProperty />
              </RequireAuth>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
        <CompareBar />
      </FilterProvider>
    </BrowserRouter>
  );
}

export default App;
