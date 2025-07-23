import { FaArrowUp, FaBuilding } from "react-icons/fa6";
import Councils from "../Councils";
import { useEffect, useState } from "react";
import { getLocalServices } from "../../services/api";
import { GrowingSpinner } from "../spinners";
import ErrorAlert from "../ErrorAlert";
import NoDataFound from "../NoDataFound";

type Council = {
  _id: string;
  name: string;
};

type LocalService = {
  _id: string;
  service_name: string;
  description: string;
  category: string;
  website_url: string;
  contact_email: string;
  contact_phone: string;
  council: Council;
  uploaded_by: string;
  __v: number;
};

const LocalServicesPage: React.FC = () => {
  const [localServices, setLocalServices] = useState<LocalService[]>([]);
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

    getLocalServices()
      .then((data: LocalService[]) => {
        setLocalServices(data);
        if (data.length) setShowFilterBox(true);
      })
      .catch((error: unknown) => {
        console.error("Error fetching local-services:", error);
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
      <ErrorAlert message="Failed to load local services. Please try again later." />
    );

  const filteredLocalServices = selectedCouncilId
    ? localServices.filter((service: LocalService) => {
       return  service.council._id === selectedCouncilId;
      })
    : localServices;

  const uniqueCouncils: Council[] = localServices
    .map((l: LocalService) => l.council)
    .filter((council: Council, index: number, arr: Council[]) => {
      return index === arr.findIndex((c: Council) => c.name === council.name);
    });

  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          {/* Services Section */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12">
                <div className="section-title">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Local Services
                  </h4>
                  <a
                    className="text-secondary font-weight-medium text-decoration-none"
                    href="#"
                  />
                </div>
              </div>

              {localServices.length === 0 && (
                <div className="col-12">
                  <NoDataFound message="No Local Services Found" />
                </div>
              )}

              {filteredLocalServices.map((service: LocalService) => (
                <div className="col-lg-12" key={service._id}>
                  <div className="d-flex align-items-center bg-white mb-3 p-3 border rounded">
                    <div
                      className="mr-3"
                      style={{ fontSize: "2rem", color: "#007bff" }}
                    >
                      <FaBuilding />
                    </div>
                    <div className="w-100 h-100 d-flex flex-column justify-content-center">
                      <div className="mb-2 ">
                        <span className="text-body">
                          <small className="badge badge-primary text-body text-uppercase font-weight-semi-bold p-1 ml-3">
                            {service.category}
                          </small>
                          <small className="ml-3 badge text-white btn-secondary">
                            {" "}
                            {service.council.name}
                          </small>
                        </span>
                      </div>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        href={service.website_url}
                      >
                        {service.service_name}
                      </a>
                      <div className="mb-2">
                        <i className="text-primary">
                          <small
                            dangerouslySetInnerHTML={{
                              __html: service.description,
                            }}
                          />
                        </i>
                      </div>
                      <div>
                        <span className="mr-3">
                          <strong>Email:</strong> {service.contact_email}
                        </span>
                        <span>
                          <strong>Phone:</strong> {service.contact_phone}
                        </span>
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          className="badge badge-primary text-uppercase font-weight-semi-bold p-1 ml-3"
                          href={service.website_url}
                        >
                          Visit Website
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Councils Sidebar */}
          {showFilterbox && (
            <div className="col-lg-4">
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Filter By Council
                  </h4>
                </div>
                <Councils
                  councils={uniqueCouncils}
                  selectedCouncilId={selectedCouncilId}
                  onSelectCouncil={(id) => setSelectedCouncilId(id)}
                />
              </div>
            </div>
          )}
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
};

export default LocalServicesPage;
