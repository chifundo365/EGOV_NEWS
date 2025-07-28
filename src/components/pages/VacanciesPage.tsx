import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa6";
import { FaBriefcase } from "react-icons/fa";
import { CouncilListFilter } from "../Councils";
import { getVacancies } from "../../services/api";
import { GrowingSpinner } from "../Spinners";
import ErrorAlert from "../ErrorAlert";
import NoDataFound from "../NoDataFound";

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
  const [fetching, setFetching] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorLoading, setErrorLoading] = useState<boolean>(false);
  const [showFilterbox, setShowFilterBox] = useState<boolean>(false);
  const [selectedCouncilId, setSelectedCouncilId] = useState<string | null>(
    null
  );

  useEffect(() => {
    let delayTimer: ReturnType<typeof setTimeout> | null = null;

    setFetching(true);

    delayTimer = setTimeout(() => setLoading(true), 300);

    getVacancies()
      .then(data => {
        setVacancies(data);
        if (data.length) setShowFilterBox(true);
      })
      .catch(error => {
        console.error("Error fetching vacancies:", error);
        setErrorLoading(true);
      })
      .finally(() => {
        setFetching(false);
        setLoading(false);
        if (delayTimer) clearTimeout(delayTimer);
      });
  }, []);

  if (fetching && loading) return <GrowingSpinner />;
  if (errorLoading)
    return (
      <ErrorAlert message="Failed to load vacancies. Please try again later." />
    );

  const filteredVacancies = selectedCouncilId
    ? vacancies.filter(vacancy => vacancy.council._id === selectedCouncilId)
    : vacancies;
  const uniqueCouncils = vacancies
    .map(v => v.council)
    .filter((council, index, self) => {
      return index === self.findIndex(c => c._id === council._id);
    });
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

              {filteredVacancies.length === 0 &&
                <NoDataFound message="No Vacancies Found" />}

              {filteredVacancies.map((vacancy, index) =>
                <div className="col-lg-6" key={index}>
                  <div
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                  >
                    <FaBriefcase
                      className="text-primary ml-3"
                      style={{ fontSize: "2rem" }}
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
          {filteredVacancies.length > 0 &&
            showFilterbox &&
            <div className="col-lg-4">
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Filter By Council
                  </h4>
                </div>
                <CouncilListFilter
                  councils={uniqueCouncils}
                  selectedCouncilId={selectedCouncilId}
                  onSelectCouncil={setSelectedCouncilId}
                />
              </div>
            </div>}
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
