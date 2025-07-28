import { useState, useEffect } from "react";
import {
  FaAngleLeft,
  FaAngleRight,
  FaEye,
  FaComment,
  FaTag,
  FaCalendarAlt,
  FaUser
} from "react-icons/fa";
import { image_1, image_2, image_3, image_4 } from "../../assets/images";
import { CouncilListFilter } from "../Councils";

const NewsDetailPage = () => {
  // Dummy data for the news article
  const article = {
    title: "Council News update",
    category: "EDUCATION",
    date: "14 June 2025",
    author: "Nkhata Bay Council",
    views: 15,
    comments: 3,
    content: "<p>Education update from the council</p>",
    image: image_1,
    authorImage: "https://egovnews.online/img/profile.png"
  };

  // Dummy data for comments
  const comments = [
    {
      id: 1,
      name: "John Doe",
      date: "01 Jan 2045",
      text:
        "Diam amet duo labore stet elitr invidunt ea clita ipsum voluptua, tempor labore accusam ipsum et no at. Kasd diam tempor rebum magna dolores sed sed eirmod ipsum.",
      image: image_2
    }
  ];

  // Dummy data for other news
  const otherNews = [
    {
      id: 1,
      title: "Welcome to Mzimba",
      date: "10-Jul-24",
      category: "Mzimba",
      image: image_4
    },
    {
      id: 2,
      title: "This is the first news",
      date: "10-Jul-24",
      category: "Mzimba",
      image: image_2
    },
    {
      id: 4,
      title: "FootBall Match at Mzuzu Stadium",
      date: "10-Jul-24",
      category: "Mzimba",
      image: image_3
    },
    {
      id: 5,
      title: "Council News update",
      date: "14-Jun-25",
      category: "Nkhata Bay",
      image: image_1
    }
  ];

  // Dummy data for trending ticker
  const trendingNews = [
    "Lorem ipsum dolor sit amet elit. Proin interdum lacus eget ante tincidunt, sed faucibus nisl sodales",
    "Lorem ipsum dolor sit amet elit. Proin interdum lacus eget ante tincidunt, sed faucibus nisl sodales"
  ];

  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);

  useEffect(
    () => {
      const interval = setInterval(() => {
        setCurrentNewsIndex(prevIndex => (prevIndex + 1) % trendingNews.length);
      }, 3000);
      return () => clearInterval(interval);
    },
    [trendingNews.length]
  );

  return (
    <div>
      {/* Breaking News Start */}
      <div className="container-fluid mt-5 mb-3 pt-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12">
              <div className="d-flex justify-content-between">
                <div
                  className="section-title border-right-0 mb-0"
                  style={{ width: "180px" }}
                >
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Trending
                  </h4>
                </div>
                <div
                  className="position-relative d-inline-flex align-items-center bg-white border border-left-0"
                  style={{
                    width: "calc(100% - 180px)",
                    paddingRight: "100px",
                    overflow: "hidden"
                  }}
                >
                  <div
                    className="text-truncate"
                    style={{
                      whiteSpace: "nowrap",
                      animation: `scrollText 15s linear infinite`,
                      padding: "0 10px"
                    }}
                  >
                    {trendingNews.map((news, index) =>
                      <a
                        key={index}
                        className={`text-secondary text-uppercase font-weight-semi-bold ${index ===
                        currentNewsIndex
                          ? ""
                          : "d-none"}`}
                        href="#"
                      >
                        {news}
                      </a>
                    )}
                  </div>
                  <div className="position-absolute" style={{ right: "20px" }}>
                    <button className="btn p-0 mr-2">
                      <FaAngleLeft />
                    </button>
                    <button className="btn p-0">
                      <FaAngleRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breaking News End */}

      {/* News With Sidebar Start */}
      <div className="container-fluid">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {/* News Detail Start */}
              <div className="position-relative mb-3">
                <img
                  className="img-fluid w-100"
                  src={article.image}
                  style={{ objectFit: "cover" }}
                  alt={article.title}
                />
                <div className="bg-white border border-top-0 p-4">
                  <div className="mb-3">
                    <a
                      className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                      href=""
                    >
                      {article.category}
                    </a>
                    <a className="text-body" href="">
                      {article.date}
                    </a>
                  </div>
                  <h1 className="mb-3 text-secondary text-uppercase font-weight-bold">
                    {article.title}
                  </h1>
                  <div dangerouslySetInnerHTML={{ __html: article.content }} />
                </div>
                <div className="d-flex justify-content-between bg-white border border-top-0 p-4">
                  <div className="d-flex align-items-center">
                    <img
                      className="rounded-circle mr-2"
                      src={article.authorImage}
                      width="25"
                      height="25"
                      alt={article.author}
                    />
                    <span>
                      {article.author}
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="ml-3">
                      <FaEye className="mr-2" />
                      {article.views}
                    </span>
                    <span className="ml-3">
                      <FaComment className="mr-2" />
                      {article.comments}
                    </span>
                  </div>
                </div>
              </div>
              {/* News Detail End */}

              {/* Comment List Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    {comments.length} Comment(s)
                  </h4>
                </div>
                <div className="bg-white border border-top-0 p-4">
                  {comments.map(comment =>
                    <div key={comment.id} className="media mb-4">
                      <img
                        src={comment.image}
                        alt="User"
                        className="img-fluid mr-3 mt-1"
                        style={{ width: "45px" }}
                      />
                      <div className="media-body">
                        <h6>
                          <a
                            className="text-secondary font-weight-bold"
                            href=""
                          >
                            {comment.name}
                          </a>
                          <small>
                            <i>
                              {comment.date}
                            </i>
                          </small>
                        </h6>
                        <p>
                          {comment.text}
                        </p>
                        <button className="btn btn-sm btn-outline-secondary">
                          Reply
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {/* Comment List End */}

              {/* Comment Form Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Leave a comment
                  </h4>
                </div>
                <div className="bg-white border border-top-0 p-4">
                  <form>
                    <div className="form-row">
                      <div className="col-sm-6">
                        <div className="form-group">
                          <label htmlFor="name">Name *</label>
                          <input
                            type="text"
                            className="form-control"
                            id="name"
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="form-group">
                          <label htmlFor="email">Email *</label>
                          <input
                            type="email"
                            className="form-control"
                            id="email"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="website">Website</label>
                      <input type="url" className="form-control" id="website" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        cols="30"
                        rows="5"
                        className="form-control"
                      />
                    </div>
                    <div className="form-group mb-0">
                      <input
                        type="submit"
                        value="Leave a comment"
                        className="btn btn-primary font-weight-semi-bold py-2 px-3"
                      />
                    </div>
                  </form>
                </div>
              </div>
              {/* Comment Form End */}
            </div>

            <div className="col-lg-4">
              {/* Social Follow Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Filter By Council
                  </h4>
                </div>
                <CouncilListFilter />
              </div>
              {/* Social Follow End */}

              {/* Ads Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Advertisement
                  </h4>
                </div>
                <div className="bg-white text-center border border-top-0 p-3">
                  <a href="">
                    <img
                      className="img-fluid"
                      src="img/news-800x500-2.jpg"
                      alt="Advertisement"
                    />
                  </a>
                </div>
              </div>
              {/* Ads End */}

              {/* Popular News Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Other News
                  </h4>
                </div>
                <div className="bg-white border border-top-0 p-3">
                  {otherNews.map(news =>
                    <div
                      key={news.id}
                      className="d-flex align-items-center bg-white mb-3"
                      style={{ height: "110px" }}
                    >
                      <img
                        className="img-fluid"
                        src={news.image}
                        alt={news.title}
                        style={{
                          width: "40%",
                          height: "110px",
                          objectFit: "cover"
                        }}
                      />
                      <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                        <div className="mb-2">
                          <a
                            className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2"
                            href=""
                          >
                            {news.category}
                          </a>
                          <a className="text-body" href="">
                            <small>
                              {news.date}
                            </small>
                          </a>
                        </div>
                        <a
                          className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                          href={`/news/${news.id}`}
                        >
                          {news.title}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {/* Popular News End */}

              {/* Newsletter Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Newsletter
                  </h4>
                </div>
                <div className="bg-white text-center border border-top-0 p-3">
                  <p>
                    Aliqu justo et labore at eirmod justo sea erat diam dolor
                    diam vero kasd
                  </p>
                  <div className="input-group mb-2" style={{ width: "100%" }}>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Your Email"
                    />
                    <div className="input-group-append">
                      <button className="btn btn-primary font-weight-bold px-3">
                        Sign Up
                      </button>
                    </div>
                  </div>
                  <small>Lorem ipsum dolor sit amet elit</small>
                </div>
              </div>
              {/* Newsletter End */}

              {/* Tags Start */}
              <div className="mb-3">
                <div className="section-title mb-0">
                  <h4 className="m-0 text-uppercase font-weight-bold">Tags</h4>
                </div>
                <div className="bg-white border border-top-0 p-3">
                  <div className="d-flex flex-wrap m-n1">
                    {[
                      "Politics",
                      "Business",
                      "Corporate",
                      "Health",
                      "Education",
                      "Science",
                      "Foods",
                      "Travel"
                    ].map((tag, index) =>
                      <a
                        key={index}
                        href=""
                        className="btn btn-sm btn-outline-secondary m-1"
                      >
                        {tag}
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {/* Tags End */}
            </div>
          </div>
        </div>
      </div>
      {/* News With Sidebar End */}

      {/* CSS for scrolling animation */}
      <style>{`
        @keyframes scrollText {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

export default NewsDetailPage;
