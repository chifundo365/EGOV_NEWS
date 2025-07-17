import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getVacancyById } from "../../services/api";
import { image_6 } from "../../assets/images";

type Vacancy = {
  _id: string;
  title: string;
  description: string;
  department: string;
  deadline: string;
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
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export default function VacancyDetailPage() {
  const { id } = useParams();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorLoading, setErrorLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    getVacancyById(id)
      .then(data => {
        setVacancy(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch vacancy:", err);
        setErrorLoading(true);
        setLoading(false);
      }).finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return <p className="text-center mt-5 text-black">Loading vacancy...</p>;

  if (errorLoading || !vacancy)
    return (
      <p className="text-center mt-5 text-danger">
        Error loading vacancy details. Please try again.
      </p>
    );

  return (
    <div className="container mt-4">
      <Link to="/vacancies" className="btn btn-sm btn-outline-primary mb-3">
        ← Back to Vacancies
      </Link>

      <div className="card shadow border-0">
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={vacancy.document || image_6}
              className="img-fluid rounded-start"
              alt={vacancy.title}
              style={{ objectFit: "cover", height: "100%" }}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h3 className="card-title text-uppercase text-primary">
                {vacancy.title}
              </h3>
              <p className="badge badge-info text-uppercase">
                {vacancy.category}
              </p>
              <p className="text-muted">
                <strong>Department:</strong> {vacancy.department}
              </p>
              <p className="text-muted">
                <strong>Council:</strong> {vacancy.council.name} (
                {vacancy.council.location})
              </p>
              <p className="text-muted">
                <strong>Salary:</strong> MWK {vacancy.salary.toLocaleString()}
              </p>
              <p className="text-muted">
                <strong>Location:</strong> {vacancy.location}
              </p>
              <p className="text-danger">
                <strong>Deadline:</strong>{" "}
                {vacancy.deadline.split("T")[0]}
              </p>
              <hr />
              <p className="card-text">{vacancy.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
