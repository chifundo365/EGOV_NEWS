import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa6";
import Councils from "../Councils";
import { getVacancies } from "../../services/api";
import { GrowingSpinner } from "../spinners";
import { image_6 } from "../../assets/images";

// const vacancies = [
//   {
//     title: "Content Manager",
//     council: "Mzimba",
//     closingDate: "2024-08-02",
//     link: "vacancies/1"
//   }
// ];

type Vacancy = {
  _id: string;
  title: string;
  description: string;
  department: string;
  deadline: string; // ISO string format (Date)
  council: {
    _id: string;
    name: string;
    location: string;
  };
  createdBy: string;
  salary: number;
  location: string;
  category: string;
  isPublished: boolean;
  document: string;
  createdAt: string; // ISO string format (Date)
  updatedAt: string; // ISO string format (Date)
  __v: number;
};

export default function VacanciesPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorLoading, setErrorLoading] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(true), 300);
    getVacancies()
      .then(data => {
        setVacancies(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching vacancies:", error);
        setErrorLoading(true);
        setLoading(false);
      })
      
      .finally(() => {
        setLoading(false);
      });

    return () => clearTimeout(timer);
  }, []);

  if (loading)
    return <GrowingSpinner />;
  if (errorLoading)
    return (
      <p className="mt-3 text-black text-center">
        Error loading Latest Vacancies. Please try refershing your browser.
      </p>
    );

  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          {/* Main Content */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12 mb-3">
                <div className="section-title">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Vacancies
                  </h4>
                </div>
              </div>

              {vacancies.map((vacancy, index) =>
                <div className="col-lg-6" key={index}>
                  <div
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                  >
                    <img
                      className="img-fluid"
                      src={image_6}
                      alt=""
                      width="20%"
                    />
                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <p className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2">
                          {vacancy.council.name}
                        </p>
                      </div>
                      <Link
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        to={`/vacancies/${vacancy._id}`}
                      >
                        {vacancy.title}
                      </Link>
                      <div className="mb-2">
                        <p className="text-danger">
                          <small>
                            Closing Date : {vacancy.deadline.split("T")[0]}
                          </small>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">
                  Filter By Council
                </h4>
              </div>
              <Councils />
            </div>
          </div>
        </div>
      </div>
      <a
        href="#"
        className="btn btn-primary btn-square back-to-top"
        style={{ display: "inline" }}
      >
        <FaArrowUp />
      </a>
    </div>
  );
}
