import { Link } from "react-router-dom";
import { FaEye, FaComment, FaTag } from "react-icons/fa";
import { image_6 } from "../../assets/images";
import { FaArrowUp } from "react-icons/fa6";

const NewsPage = () => {
  const latestNews = [
    {
      id: 4,
      title: "FootBall Match at Mzuzu Stadium",
      category: "Business",
      date: "10-Jul-24",
      image: image_6,
      excerpt:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout...",
      views: 15,
      comments: 3,
      author: "Mzimba Council"
    },
    {
      id: 5,
      title: "FootBall Match at Mzuzu Stadium",
      category: "Business",
      date: "10-Jul-24",
      image: image_6,
      excerpt:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout...",
      views: 15,
      comments: 3,
      author: "Mzimba Council"
    },

    {
      id: 6,
      title: "FootBall Match at Mzuzu Stadium",
      category: "Business",
      date: "10-Jul-24",
      image: "uploads/news/news-800x500-11720592309.jpg",
      excerpt:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout...",
      views: 15,
      comments: 3,
      author: "Mzimba Council"
    }
    // Add other news items similarly
  ];

  const otherNews = [
    {
      id: 1,
      title: "Welcome to Mzimba",
      category: "Mzimba",
      date: "10-Jul-24",
      image: image_6
    }
  ];

  const councils = ["Nkhata Bay", "Kalonga", "Chitipa", "Rumphi", "Mzimba"];
  const tags = [
    "Politics",
    "Business",
    "Corporate",
    "Health",
    "Education",
    "Science",
    "Foods",
    "Travel"
  ];

  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          {/* Main News Column */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12">
                <div className="section-title">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Latest News
                  </h4>
                </div>
              </div>

              {latestNews.map(news =>
                <div className="col-lg-6" key={news.id}>
                  <div className="position-relative mb-3">
                    <img
                      className="img-fluid w-100"
                      src={news.image}
                      alt={news.title}
                      style={{ objectFit: "cover", height: "250px" }}
                    />
                    <div className="bg-white border border-top-0 p-4">
                      <div className="mb-2">
                        <span className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2">
                          {news.category}
                        </span>
                        <span className="text-body">
                          <small>
                            {news.date}
                          </small>
                        </span>
                      </div>
                      <Link
                        className="h4 d-block mb-3 text-secondary text-uppercase font-weight-bold"
                        to={`/news/${news.id}`}
                      >
                        {news.title}
                      </Link>
                      <p className="m-0">
                        {news.excerpt}
                      </p>
                    </div>
                    <div className="d-flex justify-content-between bg-white border border-top-0 p-4">
                      <div className="d-flex align-items-center">
                        <img
                          className="rounded-circle mr-2"
                          src="img/profile.png"
                          width="25"
                          height="25"
                          alt="Author"
                        />
                        <small>
                          {news.author}
                        </small>
                      </div>
                      <div className="d-flex align-items-center">
                        <small className="ml-3">
                          <FaEye className="mr-2" />
                          {news.views}
                        </small>
                        <small className="ml-3">
                          <FaComment className="mr-2" />
                          {news.comments}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="col-lg-4">
            {/* Council Filter */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">
                  Filter By Council
                </h4>
              </div>
              <div className="bg-white border border-top-0 p-3">
                {councils.map((council, index) =>
                  <Link
                    key={index}
                    to=""
                    className="d-block w-100 text-white text-decoration-none mb-3"
                    style={{ background: "#39569E" }}
                  >
                    <div
                      style={{ height: "100%" }}
                      className="d-flex align-items-center justify-content-start"
                    >
                      <div
                        style={{
                          width: "65px",
                          height: "100%",
                          backgroundColor: "#34427e"
                        }}
                        className="d-flex align-items-center justify-content-center mr-4"
                      >
                        <FaTag
                          color="white"
                          size="20"
                          style={{
                            height: "100%",
                            width: "auto",
                            fontSize: "24px",
                            padding: "20px",
                            margin: "0"
                          }}
                        />
                      </div>

                      <span className="font-weight-medium">
                        {council}
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>

            {/* Other News */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">
                  Other News
                </h4>
              </div>
              <div className="bg-white border border-top-0 p-3">
                {otherNews.map(news =>
                  <div
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                    key={news.id}
                  >
                    <img
                      className="img-fluid"
                      src={news.image}
                      alt={news.title}
                      style={{
                        width: "40%",
                        height: "100%",
                        objectFit: "cover"
                      }}
                    />
                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <span className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2">
                          {news.category}
                        </span>
                        <span className="text-body">
                          <small>
                            {news.date}
                          </small>
                        </span>
                      </div>
                      <Link
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        to={`/news/${news.id}`}
                      >
                        {news.title}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Newsletter */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">
                  Newsletter
                </h4>
              </div>
              <div className="bg-white text-center border border-top-0 p-3">
                <p>Stay updated with our latest news</p>
                <div className="input-group mb-2" style={{ width: "100%" }}>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Your Email"
                  />
                  <div className="input-group-append">
                    <button className="btn btn-primary font-weight-bold px-3">
                      Sign Up
                    </button>
                  </div>
                </div>
                <small>We never share your email</small>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">Tags</h4>
              </div>
              <div className="bg-white border border-top-0 p-3">
                <div className="d-flex flex-wrap m-n1">
                  {tags.map((tag, index) =>
                    <Link
                      key={index}
                      to=""
                      className="btn btn-sm btn-outline-secondary m-1"
                    >
                      {tag}
                    </Link>
                  )}
                </div>
              </div>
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

export default NewsPage;
