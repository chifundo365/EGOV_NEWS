import Slider from 'react-slick';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { image_1, image_2, image_3, image_6 } from '../../assets/images';
const Homepage = () => {
  // Sample data for the carousel
  const carouselItems = [
    {
      id: 1,
      image: image_1,
      date: "10 July 2024",
      title: "Welcome to Mzimba",
      link: "news/1"
    },
    {
      id: 4,
      image: image_2,
      category: "SPORTS",
      date: "10 July 2024",
      title: "FootBall Match at Mzuzu Stadium",
      link: "news/4"
    },
    {
      id: 3,
      image: image_3,
      category: "EDUCATION",
      date: "10 July 2024",
      title: "This is the second news",
      link: "news/3"
    },
    {
      id: 2,
      image: image_2,
      category: "SPORTS",
      date: "10 July 2024",
      title: "This is the first news",
      link: "news/2"
    }
  ];

  // Sample data for the right side grid
  const gridItems = [
    {
      id: 5,
      image: image_6,
      category: "EDUCATION",
      date: "14 June 2025",
      title: "Council News update",
      link: "news/5"
    },
    {
      id: 4,
      image: image_3,
      category: "SPORTS",
      date: "10 July 2024",
      title: "FootBall Match at Mzuzu Stadium",
      link: "news/4"
    },
    {
      id: 3,
      image: image_1,
      category: "EDUCATION",
      date: "10 July 2024",
      title: "This is the second news",
      link: "news/3"
    },
    {
      id: 2,
      image: image_2,
      category: "SPORTS",
      date: "10 July 2024",
      title: "This is the first news",
      link: "news/2"
    }
  ];

  // Custom arrow components
  const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="slick-arrow slick-next" onClick={onClick}>
        <FaChevronRight className="text-white" size={24} />
      </div>
    );
  };

  const PrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="slick-arrow slick-prev" onClick={onClick}>
        <FaChevronLeft className="text-white" size={24} />
      </div>
    );
  };

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: dots => (
      <div style={{ bottom: '20px' }}>
        <ul style={{ margin: '0px', padding: '0px' }}>{dots}</ul>
      </div>
    ),
    customPaging: i => (
      <div style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        backgroundColor: i === settings.currentSlide ? '#ffffff' : 'rgba(255,255,255,0.5)',
        margin: '0 4px'
      }}></div>
    )
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-lg-7 px-0">
          <Slider {...settings} className="main-carousel position-relative">
            {carouselItems.map((item) => (
              <div key={item.id} className="position-relative overflow-hidden" style={{ height: '500px' }}>
                <img className="img-fluid h-100 w-100" src={item.image} style={{ objectFit: 'cover' }} alt={item.title} />
                <div className="overlay">
                  <div className="mb-2">
                    <a className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2" href="">
                      {item.category}
                    </a>
                    <a className="text-white" href={item.link}>
                      {item.date}
                    </a>
                  </div>
                  <a className="h2 m-0 text-white text-uppercase font-weight-bold" href={item.link}>
                    {item.title}
                  </a>
                </div>
              </div>
            ))}
          </Slider>
        </div>
        <div className="col-lg-5 px-0">
          <div className="row mx-0">
            {gridItems.map((item) => (
              <div key={item.id} className="col-md-6 px-0">
                <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
                  <img className="img-fluid w-100 h-100" src={item.image} style={{ objectFit: 'cover' }} alt={item.title} />
                  <div className="overlay">
                    <div className="mb-2">
                      <a className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2" href="">
                        {item.category}
                      </a>
                      <a className="text-white" href={item.link}>
                        <small>{item.date}</small>
                      </a>
                    </div>
                    <a className="h6 m-0 text-white text-uppercase font-weight-semi-bold" href={item.link}>
                      {item.title}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;