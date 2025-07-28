import { useEffect, useState } from "react";
import { CouncilListFilter } from "../Councils";
import { getDocuments } from "../../services/api";
import { MdOutlineFileCopy } from "react-icons/md";
import ErrorAlert from "../ErrorAlert";
import { GrowingSpinner } from "../Spinners";
import BackToTop from "../BackToTop";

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
  const [fetching, setFetching] = useState<boolean>(false);
  const [errorLoading, setErrorLoading] = useState<boolean>(false);
  const [showFilterbox, setShowFilterBox] = useState<boolean>(false);
  const [selectedCouncilId, setSelectedCouncilId] = useState<string | null>(
    null
  );
  useEffect(() => {
    let delayTimer: ReturnType<typeof setTimeout> | null = null;

    setFetching(true);

    delayTimer = setTimeout(() => setLoading(true), 300);

    getDocuments()
      .then(data => {
        setDocuments(data);
        if (data.length) setShowFilterBox(true);
      })
      .catch(() => {
        setErrorLoading(true);
      })
      .finally(() => {
        setLoading(false);
        setFetching(false);
        if (delayTimer) clearTimeout(delayTimer);
      });
  }, []);

  if (fetching && loading) return <GrowingSpinner />;
  if (errorLoading)
    return (
      <ErrorAlert message="Failed to load documents. Please try again later." />
    );

  const filteredDocuments = selectedCouncilId
    ? documents.filter(document => document.council._id === selectedCouncilId)
    : documents;
  const uniqueCouncils = documents
    .map(d => d.council)
    .filter((council, index, self) => {
      return index === self.findIndex(c => c._id === council._id);
    });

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
                    download={true}
                    className="text-secondary font-weight-medium text-decoration-none"
                    href="#"
                  />
                </div>
              </div>

              <div className="col-lg-12">
                {filteredDocuments.map((doc, index) =>
                  <div
                    key={index}
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                  >
                    <MdOutlineFileCopy size={50} />

                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <a className="text-body" href="#">
                          <small className="mr-2">
                            Uploaded : {doc.createdAt}
                          </small>
                           <small className="ml-3 badge text-white btn-secondary">
                            {doc.council.name}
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
          {filteredDocuments.length > 0 &&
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
      <BackToTop />
    </div>
  </div>
  );
};

export default DocumentsPage;
