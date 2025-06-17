import { FaArrowUp } from "react-icons/fa";
import { image_1, image_2, image_3 } from "../../assets/images";

const HomePage = ({
  // ...existing code...

  // Example dummy data for randomNews
  randomNews = [
    {
      id: 1,
      title: "Government Launches New Digital Services Portal",
      date: "2025-06-10",
      summary:
        "The Ministry of Information has unveiled a new portal to streamline access to public services online.",
      link: "/news/1",
      image: image_1
    },
    {
      id: 2,
      title: "Local Council Approves Road Rehabilitation Project",
      date: "2025-06-12",
      summary:
        "A major road rehabilitation project has been approved to improve transportation in rural areas.",
      link: "/news/2",
      image: image_2
    },
    {
      id: 3,
      title: "Public Health Campaign Sees High Turnout",
      date: "2025-06-14",
      summary:
        "Thousands participated in the annual health awareness campaign across the country.",
      link: "/news/3",
      image: image_1
    },
    {
      id: 4,
      title: "Education Grants Announced for Underprivileged Students",
      date: "2025-06-15",
      summary:
        "The government has announced new grants to support students from low-income families.",
      link: "/news/4",
      image: image_2
    },
    {
      id: 5,
      title: "Environmental Initiative Receives International Recognition",
      date: "2025-06-16",
      summary:
        "A local environmental project has been recognized for its impact on sustainable development.",
      link: "/news/5",
      image: image_3
    }
  ],
  recentNews = [],
  councils = [],
  events = [],
  randomEvents = []
}) => {
  return (
    <div className="container-fluid">
      {/* Main News Slider */}
      <div className="row">
        <div className="col-lg-7 px-0">
          <div className="owl-carousel main-carousel position-relative">
            {randomNews.length
              ? randomNews.map(item =>
                  <div
                    className="position-relative overflow-hidden"
                    style={{ height: 500 }}
                    key={item.id}
                  >
                    <img
                      className="img-fluid h-100"
                      src={item.image}
                      style={{ objectFit: "cover" }}
                      alt="news"
                    />
                    <div className="overlay">
                      <div className="mb-2">
                        <a
                          className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                          href="#"
                        >
                          {item.category}
                        </a>
                        <a className="text-white" href={`news/${item.id}`}>
                          {item.created_at}
                        </a>
                      </div>
                      <a
                        className="h2 m-0 text-white text-uppercase font-weight-bold"
                        href={`news/${item.id}`}
                      >
                        {item.news_title}
                      </a>
                    </div>
                  </div>
                )
              : <div
                  className="position-relative overflow-hidden"
                  style={{ height: 500 }}
                >
                  <h2>Nothing to show !!</h2>
                </div>}
          </div>
        </div>
        <div className="col-lg-5 px-0">
          <div className="row mx-0">
            {recentNews.map(item =>
              <div className="col-md-6 px-0" key={item.id}>
                <div
                  className="position-relative overflow-hidden"
                  style={{ height: 250 }}
                >
                  <img
                    className="img-fluid w-100 h-100"
                    src={item.image}
                    style={{ objectFit: "cover" }}
                    alt="recent"
                  />
                  <div className="overlay">
                    <div className="mb-2">
                      <a
                        className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                        href="#"
                      >
                        {item.category}
                      </a>
                      <a className="text-white" href={`news/${item.id}`}>
                        {item.created_at}
                      </a>
                    </div>
                    <a
                      className="h6 m-0 text-white text-uppercase font-weight-semi-bold"
                      href={`news/${item.id}`}
                    >
                      {item.news_title}
                    </a>
                  </div>
                </div>
              </div>
            )}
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

export default HomePage;
