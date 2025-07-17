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
import JobApplicationPage from "./components/pages/JobApplicationPage";
import VacancyDetailPage from "./components/pages/VacanciesDetailPage";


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

  const dummyProps = {
    news: [
      {
        id: 1,
        image: "https://via.placeholder.com/800x500",
        news_title: "Sample News Title One",
        content: "<p>This is the content of the news item one.</p>",
        created_at: "2025-06-09T12:00:00Z",
        council: "Lilongwe"
      },
      {
        id: 2,
        image: "https://via.placeholder.com/800x500",
        news_title: "Sample News Title Two",
        content: "<p>This is the content of the news item two.</p>",
        created_at: "2025-06-08T10:30:00Z",
        council: "Blantyre"
      }
    ],
    councils: [
      {
        id: 1,
        council_name: "Lilongwe"
      },
      {
        id: 2,
        council_name: "Blantyre"
      }
    ],
    randomnews: [
      {
        id: 3,
        image: "https://via.placeholder.com/150",
        news_title: "Random News A",
        created_at: "2025-06-07T09:00:00Z",
        council: "Mzuzu"
      },
      {
        id: 4,
        image: "https://via.placeholder.com/150",
        news_title: "Random News B",
        created_at: "2025-06-06T08:00:00Z",
        council: "Zomba"
      }
    ]
  };

  return (
    <>
      {!hideLayout && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage {...dummyData} />} />
          <Route path="/news" element={<NewsPage {...dummyProps} />} />
          <Route path="/local_services" element={<LocalServicesPage />} />
          <Route path="/resources" element={<DocumentsPage />} />
          <Route path="/events" element={<EventsPage />} />
  
          <Route path="/councils" element={<CouncilsPage />} />"
          <Route path="/councils/:id" element={<CouncilDetailPage />} />
  
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />

          <Route path="/vacancies" element={<GrantsPage />} />
          <Route path="/vacancies/:id" element={<VacancyDetailPage />} />

        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </>
  )
}

export default App