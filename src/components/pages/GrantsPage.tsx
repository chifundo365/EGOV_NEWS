import { FaArrowUp } from "react-icons/fa6";
import Councils from "../Councils";

const vacancies = [
  {
    title: "Content Manager",
    council: "Mzimba",
    closingDate: "2024-08-02",
    link: "vacancies/1"
  }
];

const GrantsPage = () => {
  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          {/* Main Content */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12">
                <div className="section-title">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Grants &gt; Vacancies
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
                      src="https://egovnews.online/img/vacancy.png"
                      alt=""
                      width="10%"
                    />
                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <a
                          className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2"
                          href="#"
                        >
                          {vacancy.council}
                        </a>
                      </div>
                      <a
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        href={vacancy.link}
                      >
                        {vacancy.title}
                      </a>
                      <div className="mb-2">
                        <a className="text-body" href="#">
                          <small>
                            Closing Date : {vacancy.closingDate}
                          </small>
                        </a>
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
};

export default GrantsPage;
