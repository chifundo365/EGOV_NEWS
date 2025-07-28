import { useEffect, useState } from "react";
import { FaTag } from "react-icons/fa";
import { useParams, Link } from "react-router-dom";
import { CouncilListFilter } from "../Councils";
import { getCouncilById } from "../../services/api";
import {image_3} from "../../assets/images";

type Council = {
  _id: string;
  name: string;
  description?: string;
  district: string;
  contactEmail: string;
  contactPhone: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  _v: number;
}

const CouncilDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [council, setCouncil] = useState<Council | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorLoading, setErrorLoading] = useState(false);
  useEffect(() => {
    if (id) {
      getCouncilById(id)
        .then((council) => {
          setCouncil(council);
        })
        .catch(() => {
          setErrorLoading(true);
        }).finally(() => {
          setLoading(false);
        });
    } 
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (errorLoading) return <p>Error loading council details.</p>;

  return (
    <>
      {/* Trending Section */}
      <div className="container-fluid mt-5 mb-3 pt-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12">
              <div className="d-flex justify-content-between">
                <div
                  className="section-title border-right-0 mb-0"
                  style={{ width: "180px" }}
                >
                  <h4 className="m-0 text-uppercase font-weight-bold">Trending</h4>
                </div>
                <div
                  className="owl-carousel tranding-carousel position-relative d-inline-flex align-items-center bg-white border border-left-0"
                  style={{ width: "calc(100% - 180px)", paddingRight: "100px" }}
                >
                  <div className="text-truncate">
                    <Link
                      className="text-secondary text-uppercase font-weight-semi-bold"
                      to=""
                    >
                      Lorem ipsum dolor sit amet elit. Proin interdum lacus eget ante tincidunt, sed faucibus nisl sodales
                    </Link>
                  </div>
                  <div className="text-truncate">
                    <Link
                      className="text-secondary text-uppercase font-weight-semi-bold"
                      to=""
                    >
                      Lorem ipsum dolor sit amet elit. Proin interdum lacus eget ante tincidunt, sed faucibus nisl sodales
                    </Link>
                  </div>
                  <div className="text-truncate">
                    <Link
                      className="text-secondary text-uppercase font-weight-semi-bold"
                      to=""
                    >
                      Lorem ipsum dolor sit amet elit. Proin interdum lacus eget ante tincidunt, sed faucibus nisl sodales
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Council Content */}
      <div className="container-fluid">
        <div className="container">
          <div className="row">
            {/* Left Side */}
            <div className="col-lg-8">
              {/* Council Detail */}
              <div className="position-relative mb-3">
                <img
                  className="img-fluid w-100"
                  src={ image_3}
                  style={{ objectFit: "cover" }}
                  alt="Council Cover"
                />
                <div className="bg-white border border-top-0 p-4">
                  <div className="mb-3">
                    <a className="text-body" href="">
                      {council && council.createdAt }
                    </a>
                  </div>
                  <h4>Welcome to</h4>
                  <h1 className="mb-3 text-secondary text-uppercase font-weight-bold">
                    { council && council.name}
                  </h1>
                  <div>
                    <p>{ council && council.description }</p>
                    {/* Content omitted for brevity - include the full paragraph content in real use */}
                  </div>
                </div>
              </div>

              {/* District Commissioner */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    The District Commissioner
                  </h4>
                </div>
                <div className="bg-white border border-top-0 p-4">
                  <div className="my-div">
                    <div className="text-container">
                      <p>Not yet set !!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="col-lg-4">
              {/* Other Councils */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">Other Councils</h4>
                </div>
               <CouncilListFilter />
              </div>

              {/* Recent Posts */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">Recent Posts</h4>
                </div>
                <div className="bg-white border border-top-0 p-3">
                  <div
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                  >
                    <img
                      className="img-fluid"
                      src="/uploads/news/test-31749930701.jpg"
                      alt="Recent Post"
                      width="40%"
                    />
                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <a
                          className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2"
                          href=""
                        >
                          EDUCATION
                        </a>
                        <a className="text-body" href="">
                          <small>14-Jun-25</small>
                        </a>
                      </div>
                      <a
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        href="/news/5"
                      >
                        Council News update
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CouncilDetailPage;
