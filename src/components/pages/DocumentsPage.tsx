import Councils from "../Councils";
import { FaArrowUp } from "react-icons/fa";

const documents = [
  {
    title: "List Of Council",
    uploadedAt: "11-Jul-24",
    fileUrl: "uploads/files/test1720685340.pdf"
  },
  {
    title: "Resource Example",
    uploadedAt: "11-Jul-24",
    fileUrl: "uploads/files/test1720685278.pdf"
  }
];

const DocumentsPage = () => {
  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          {/* Documents Section */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12">
                <div className="section-title">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Documents -&gt; All
                  </h4>
                  <a
                    className="text-secondary font-weight-medium text-decoration-none"
                    href="#"
                  />
                </div>
              </div>

              <div className="col-lg-12">
                {documents.map((doc, index) =>
                  <div
                    key={index}
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                  >
                    <img
                      className="img-fluid"
                      src="https://egovnews.online/img/file_placeholder.jpg"
                      width="10%"
                      alt=""
                    />
                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <a className="text-body" href="#">
                          <small>
                            Uploaded : {doc.uploadedAt}
                          </small>
                        </a>
                      </div>
                      <a
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        href="#"
                      >
                        {doc.title}
                      </a>
                      <div className="mb-2">
                        <a
                          target="__blank"
                          className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2"
                          href={doc.fileUrl}
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Section */}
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

export default DocumentsPage;
