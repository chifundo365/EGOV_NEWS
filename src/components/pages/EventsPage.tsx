import Councils from "../Councils";
import { image_1, image_2, image_3, image_6 } from "../../assets/images";

import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaEye,
  FaComment,
  FaUserCircle,
  FaUserAlt,
  FaUser
} from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa6";

const EventsPage = () => {
  // Sample data - replace with your actual data source
  const latestEvents = [
    {
      id: 4,
      title: "Football Match",
      category: "Mzimba",
      date: "2024-07-12",
      time: "14:03 -> 16:03",
      image: image_6,
      excerpt:
        "Contrary to popular belief, Lorem Ipsum is not simply random text...",
      views: 2,
      comments: 1,
      author: "Mzimba Council",
      type: "SPORTS"
    },
    {
      id: 5,
      title: "BasketBall Match",
      category: "Lilongwe",
      date: "2024-07-12",
      time: "14:03 -> 16:03",
      image: image_6,
      excerpt:
        "Contrary to popular belief, Lorem Ipsum is not simply random text...",
      views: 2,
      comments: 1,
      author: "Lilongwe Council",
      type: "SPORTS"
    },

    {
      id: 6,
      title: "BasketBall Match",
      category: "Lilongwe",
      date: "2024-07-12",
      time: "14:03 -> 16:03",
      image: image_6,
      excerpt:
        "Contrary to popular belief, Lorem Ipsum is not simply random text...",
      views: 2,
      comments: 1,
      author: "Lilongwe Council",
      type: "SPORTS"
    }
  ];

  const otherEvents = [
    {
      id: 1,
      title: "Football Match 009",
      category: "SPORTS",
      date: "2024-07-13",
      image: image_6
    },
    {
      id: 2,
      title: "Football Match 009",
      category: "SPORTS",
      date: "2024-07-13",
      image: image_6
    }
  ];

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
          {/* Main Events Column */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12">
                <div className="section-title">
                  <h4 className="m-0 text-uppercase font-weight-bold">
                    Latest Events
                  </h4>
                </div>
              </div>

              {latestEvents.map(event =>
                <div className="col-lg-12" key={event.id}>
                  <div className="row news-lg mx-0 mb-3">
                    <div className="col-md-6 h-100 px-0">
                      <img
                        className="img-fluid h-100"
                        src={event.image}
                        alt={event.title}
                        style={{ objectFit: "cover", width: "100%" }}
                      />
                    </div>
                    <div className="col-md-6 d-flex flex-column border bg-white h-100 px-0">
                      <div className="p-4">
                        <div className="mb-2">
                          <span className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2">
                            {event.category}
                          </span>
                          <span className="text-body">
                            <small>
                              <FaCalendarAlt className="mr-1" /> {event.date} |{" "}
                              <FaClock className="mr-1 ml-2" /> {event.time}
                            </small>
                          </span>
                        </div>
                        <Link
                          className="h4 d-block mb-3 text-secondary text-uppercase font-weight-bold"
                          to={`/events/${event.id}`}
                        >
                          {event.title}
                        </Link>
                        <p className="m-0">
                          {event.excerpt}
                        </p>
                      </div>
                      <div className="d-flex justify-content-between bg-white border-top mt-auto p-4">
                        <div className="d-flex align-items-center">
                          <FaUserCircle
                            color="#9abadf"
                            className="rounded-circle mr-2"
                            style={{ width: "25px", height: "25px" }}
                          />
                          <small>
                            {event.author}
                          </small>
                        </div>
                        <div className="d-flex align-items-center">
                          <small className="ml-3">
                            <FaEye className="mr-1" /> {event.views}
                          </small>
                          <small className="ml-3">
                            <FaComment className="mr-1" /> {event.comments}
                          </small>
                        </div>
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
              <Councils />
            </div>

            {/* Other Events */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">
                  Other Events
                </h4>
              </div>
              <div className="bg-white border border-top-0 p-3">
                {otherEvents.map(event =>
                  <div
                    className="d-flex align-items-center bg-white mb-3"
                    style={{ height: "110px" }}
                    key={event.id}
                  >
                    <img
                      className="img-fluid"
                      src={event.image}
                      alt={event.title}
                      style={{
                        width: "40%",
                        height: "100%",
                        objectFit: "cover"
                      }}
                    />
                    <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                      <div className="mb-2">
                        <span className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2">
                          {event.category}
                        </span>
                        <span className="text-body">
                          <small>
                            {event.date}
                          </small>
                        </span>
                      </div>
                      <Link
                        className="h6 m-0 text-secondary text-uppercase font-weight-bold"
                        to={`/events/${event.id}`}
                      >
                        {event.title}
                      </Link>
                    </div>
                  </div>
                )}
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

export default EventsPage;
