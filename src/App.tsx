import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer"
import HomePage from "./components/pages/HomePage";
import NewsPage from "./components/pages/NewsPage";
import NewsDetailPage from "./components/pages/NewsDetailPage";
import LocalServicesPage from "./components/pages/LocalServicesPage";
import DocumentsPage from "./components/pages/DocumentsPage";
import GrantsPage from "./components/pages/VacanciesPage";
import EventsPage from "./components/pages/EventsPage";
import CouncilsPage from "./components/pages/CouncilsPage";
import CouncilDetailPage from "./components/pages/CouncilDetailPage"
import ContactPage from "./components/pages/ContactPage";
import VacancyDetailPage from "./components/pages/VacanciesDetailPage";
import Forum from "./components/pages/Forum";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegisterPage";


function App() {

  const location = useLocation();
  const noLayoutRoutes = ["/admin"];

  const hideLayout = noLayoutRoutes.includes(location.pathname)

  const dummyData = {
    randomNews: [
      {
        id: 1,
        image: 'https://via.placeholder.com/800x400',
        category: 'Politics',
        created_at: '2025-06-01',
        news_title: 'New Policy Announced',
      },
    ],
    recentNews: [
      {
        id: 2,
        image: 'https://via.placeholder.com/400x250',
        category: 'Health',
        created_at: '2025-06-05',
        news_title: 'Hospital Upgrades Services',
      },
    ],
    councils: [],
    events: [],
    randomEvents: [],
  };

  return (
    <>
      {!hideLayout && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage {...dummyData} />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/local_services" element={<LocalServicesPage />} />
          <Route path="/resources" element={<DocumentsPage />} />
          <Route path="/events" element={<EventsPage />} />
  
          <Route path="/councils" element={<CouncilsPage />} />"
          <Route path="/councils/:id" element={<CouncilDetailPage />} />
  
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />

          <Route path="/vacancies" element={<GrantsPage />} />
          <Route path="/vacancies/:id" element={<VacancyDetailPage />} />


          <Route path="/forum" element={<Forum />} />

          <Route path="/login" element={<LoginPage/>} />
          <Route path="/register" element={<RegisterPage/>} />
        </Routes>

      </main>

      {!hideLayout && <Footer />}
    </>
  )
}

export default App