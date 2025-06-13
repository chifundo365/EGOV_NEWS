import React from 'react';
import { 
  FaMapMarkerAlt, 
  FaEnvelopeOpen, 
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaVimeoV
} from 'react-icons/fa';
import SocialLink from '../../components/SocialLink';


const ContactPage: React.FC = () => {
  return (
    <div className="container-fluid mt-5 pt-3">
      <div className="container">
        <div className="row">
          {/* Left Column - Contact Form */}
          <div className="col-lg-8">
            <div className="section-title mb-0">
              <h4 className="m-0 text-uppercase font-weight-bold">Contact Us For Any Queries</h4>
            </div>
            <div className="bg-white border border-top-0 p-4 mb-3">
              <div className="mb-4">
                <h6 className="text-uppercase font-weight-bold">Contact Info</h6>
                <p className="mb-4">
                  The contact form is currently inactive. Get a functional and working contact form with Ajax & PHP in a few minutes. 
                  Just copy and paste the files, add a little code and you're done. <a href="https://htmlcodex.com/contact-form">Download Now</a>.
                </p>
                
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-2">
                    <FaMapMarkerAlt className="text-primary mr-2" />
                    <h6 className="font-weight-bold mb-0">Our Office</h6>
                  </div>
                  <p className="m-0">123 Street, New York, USA</p>
                </div>
                
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-2">
                    <FaEnvelopeOpen className="text-primary mr-2" />
                    <h6 className="font-weight-bold mb-0">Email Us</h6>
                  </div>
                  <p className="m-0">info@example.com</p>
                </div>
                
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-2">
                    <FaPhoneAlt className="text-primary mr-2" />
                    <h6 className="font-weight-bold mb-0">Call Us</h6>
                  </div>
                  <p className="m-0">+012 345 6789</p>
                </div>
              </div>
              
              <h6 className="text-uppercase font-weight-bold mb-3">Contact Us</h6>
              <form>
                <div className="form-row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <input 
                        type="text" 
                        className="form-control p-4" 
                        placeholder="Your Name" 
                        required 
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <input 
                        type="email" 
                        className="form-control p-4" 
                        placeholder="Your Email" 
                        required 
                      />
                    </div>
                  </div>
                </div>
                
                <div className="form-group">
                  <input 
                    type="text" 
                    className="form-control p-4" 
                    placeholder="Subject" 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <textarea 
                    className="form-control" 
                    rows={4} 
                    placeholder="Message" 
                    required 
                  />
                </div>
                
                <div>
                  <button 
                    className="btn btn-primary font-weight-semi-bold px-4" 
                    style={{ height: '50px' }} 
                    type="submit"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          {/* Right Column - Social & Newsletter */}
          <div className="col-lg-4">
            {/* Social Follow */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">Follow Us</h4>
              </div>
              <div className="bg-white border border-top-0 p-3">
                <SocialLink 
                  icon={<FaFacebookF />} 
                  bgColor="#39569E" 
                  text="12,345 Fans" 
                />
                <SocialLink 
                  icon={<FaTwitter />} 
                  bgColor="#52AAF4" 
                  text="12,345 Followers" 
                />
                <SocialLink 
                  icon={<FaLinkedinIn />} 
                  bgColor="#0185AE" 
                  text="12,345 Connects" 
                />
                <SocialLink 
                  icon={<FaInstagram />} 
                  bgColor="#C8359D" 
                  text="12,345 Followers" 
                />
                <SocialLink 
                  icon={<FaYoutube />} 
                  bgColor="#DC472E" 
                  text="12,345 Subscribers" 
                />
                <SocialLink 
                  icon={<FaVimeoV />} 
                  bgColor="#055570" 
                  text="12,345 Followers" 
                />
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="mb-3">
              <div className="section-title mb-0">
                <h4 className="m-0 text-uppercase font-weight-bold">Newsletter</h4>
              </div>
              <div className="bg-white text-center border border-top-0 p-3">
                <p>Aliqu justo et labore at eirmod justo sea erat diam dolor diam vero kasd</p>
                <div className="input-group mb-2" style={{ width: '100%' }}>
                  <input 
                    type="text" 
                    className="form-control form-control-lg" 
                    placeholder="Your Email" 
                  />
                  <div className="input-group-append">
                    <button className="btn btn-primary font-weight-bold px-3">Sign Up</button>
                  </div>
                </div>
                <small>Lorem ipsum dolor sit amet elit</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default ContactPage;