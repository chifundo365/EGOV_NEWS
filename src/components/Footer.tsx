import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import image_1 from ".././assets/img/news-110x110-1.jpg"
import image_2 from ".././assets/img/news-110x110-2.jpg"
import image_3 from ".././assets/img/news-110x110-3.jpg"
import image_4 from ".././assets/img/news-110x110-4.jpg"
import image_5 from ".././assets/img/news-110x110-5.jpg"
import image_6 from ".././assets/img/news-110x110-1.jpg"


const images  = [image_1, image_2, image_3, image_4, image_5, image_6];

const categories = ["Sports", "Health", "Education"]; // Replace with props or fetch later

 const Footer = () =>  {
  return (
    <>
      <div className="container-fluid bg-dark pt-5 px-sm-3 px-md-5 mt-5 text-white">
        <div className="row py-4">
          {/* Get in Touch */}
          <div className="col-lg-3 col-md-6 mb-5">
            <h5 className="mb-4 text-uppercase font-weight-bold text-white">Get In Touch</h5>
            <p><FaMapMarkerAlt className="mr-2" />123 Street, New York, USA</p>
            <p><FaPhoneAlt className="mr-2" />+012 345 67890</p>
            <p><FaEnvelope className="mr-2" />info@example.com</p>

            <h6 className="mt-4 mb-3 text-uppercase font-weight-bold">Follow Us</h6>
            <div className="d-flex justify-content-start">
              <a className="btn btn-secondary btn-lg-square mr-2" href="#"><FaTwitter /></a>
              <a className="btn btn-secondary btn-lg-square mr-2" href="#"><FaFacebookF /></a>
              <a className="btn btn-secondary btn-lg-square mr-2" href="#"><FaLinkedinIn /></a>
              <a className="btn btn-secondary btn-lg-square mr-2" href="#"><FaInstagram /></a>
              <a className="btn btn-secondary btn-lg-square" href="#"><FaYoutube /></a>
            </div>
          </div>

          {/* Popular News */}
          <div className="col-lg-3 col-md-6 mb-5">
            <h5 className="mb-4 text-uppercase font-weight-bold text-white">Popular News</h5>
            {[1, 2, 3].map((_, i) => (
              <div className="mb-3" key={i}>
                <div className="mb-2">
                  <a className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2" href="#">Business</a>
                  <a className="text-body" href="#"><small>Jan 01, 2045</small></a>
                </div>
                <a className="small text-body text-uppercase font-weight-medium" href="#">
                  Lorem ipsum dolor sit amet elit. Proin vitae porta diam...
                </a>
              </div>
            ))}
          </div>

          {/* Categories */}
          <div className="col-lg-3 col-md-6 mb-5">
            <h5 className="mb-4 text-uppercase font-weight-bold text-white">Categories</h5>
            <div className="m-n1">
              {categories.map((category, i) => (
                <a key={i} href="#" className="btn btn-sm btn-secondary m-1 text-uppercase">{category}</a>
              ))}
            </div>
          </div>

          {/* Photos */}
          <div className="col-lg-3 col-md-6 mb-5">
            <h5 className="mb-4 text-uppercase font-weight-bold text-white">Egov Photos</h5>
            <div className="row">
              {images.map((src, i) => (
                <div className="col-4 mb-3" key={i}>
                  <a href="#"><img className="w-100" src={src} alt={`photo-${i}`} /></a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="container-fluid py-4 px-sm-3 px-md-5" style={{ background: "#111111" }}>
        <p className="m-0 text-center">
          &copy; <a href="/">Egov News</a>. All Rights Reserved.
        </p>
      </div>
    </>
  );
}


export default Footer;