import { FaArrowUp } from "react-icons/fa6";
import Councils from "../Councils";

const LocalServicesPage = () => {
  const service = {
    image: "uploads/localservices/mbs1720705125.png",
    created_at: "2024-07-11",
    name: "Malawi Bureau of standards",
    url_link: "https://mbsmw.org/",
    description: `
      <p>The Malawi Bureau of Standards (MBS) is a statutory organization established in 1972 by an Act of Parliament (Cap 51:02) of the Laws of Malawi (Amended as Act No 14 of 2012),
      with a mandate to promote metrology, standardization and quality assurance of commodities and of the manufacture, production, processing or treatment thereof;
      and further to provide for matters incidental to, or connected with standardization.
      The MBS is governed by a Board of Directors, the MBS Board, which is appointed by Government.
      It is responsible for managing the operations of the MBS.</p>
    `
  };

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

              <div className="col-lg-12">
                <div className="d-flex align-items-center bg-white mb-3">
                  <img
                    className="img-fluid"
                    src={service.image}
                    width="10%"
                    alt=""
                  />
                  <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                    <div className="mb-2">
                      <a className="text-body" href="#">
                        <small>
                          Created:{" "}
                          {new Date(
                            service.created_at
                          ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "2-digit"
                          })}
                        </small>
                      </a>
                    </div>
                    <a
                      target="__blank"
                      className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                      href={service.url_link}
                    >
                      {service.name}
                    </a>
                    <div className="mb-2">
                      <i className="text-body">
                        <small
                          dangerouslySetInnerHTML={{
                            __html: service.description
                          }}
                        />
                      </i>
                      <a
                        target="__blank"
                        className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2"
                        href={service.url_link}
                      >
                        Open
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Councils Sidebar */}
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
};

export default LocalServicesPage;
