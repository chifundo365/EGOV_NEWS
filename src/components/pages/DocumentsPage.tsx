import { useEffect, useState } from "react";
import Councils from "../Councils";
import { FaArrowUp } from "react-icons/fa";
import { getDocuments } from "../../services/api";
import { MdOutlineFileCopy } from "react-icons/md";


type Document = {
  _id: string;
  title: string;
  description: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  council: {
    _id: string;
    name: string;
  };
  uploadedBy: {
    _id: string;
    userName: string;
    userEmail: string;
  };
  isPublic: boolean;
  createdAt: string; 
  updatedAt: string;
  __v: number;
};

const DocumentsPage = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorLoading, setErrorLoading] = useState<boolean>(false);

  useEffect(() => {
    getDocuments()
      .then(setDocuments)
      .catch(() => {
        setErrorLoading(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading)
    return <p className="mt-3 text-center text-black">Loading Documents...</p>;
  if (errorLoading)
    return (
      <p className="mt-3 text-black text-center">
        Error loading documents. Please try again later.
      </p>
    );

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
                  <a download={true}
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
                    <MdOutlineFileCopy size={50} />

                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <a className="text-body" href="#">
                          <small>
                            Uploaded : {doc.createdAt}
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
