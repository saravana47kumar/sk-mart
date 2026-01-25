import "bootstrap-icons/font/bootstrap-icons.css";
import './Footer.css'
import logo from '../assets/logo/logo.png'
const Footer = () => {
  return (
    <footer className="footer" >
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">

          {/* Column 1 */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3" id="logo">
            <img src={logo} alt=""/>
            <h5 className="text-uppercase mb-4 fw-bold" id="logo-name">SK Mart</h5>
          </div>

          {/* Column 2 */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3" id="links">
            <h5 className="text-uppercase mb-4 fw-bold ">Links</h5>
            <p><a href="#" className=" text-decoration-none">Home</a></p>
            <p><a href="#" className=" text-decoration-none">About</a></p>
            <p><a href="#" className=" text-decoration-none">Services</a></p>
            <p><a href="#" className=" text-decoration-none">Contact</a></p>
          </div>

          {/* Column 3 */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3" id="useful-links">
            <h5 className="text-uppercase mb-4 fw-bold ">Useful Links</h5>
            <p><a href="#" className=" text-decoration-none">Privacy Policy</a></p>
            <p><a href="#" className=" text-decoration-none">Terms of Use</a></p>
            <p><a href="#" className=" text-decoration-none">FAQ</a></p>
          </div>

          {/* Column 4 */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold ">Contact</h5>
            <p><i className="bi bi-house-door"></i> 123 Main St, Madurai, India</p>
            <p><i className="bi bi-envelope"></i> info@sk-mart.com</p>
            <p><i className="bi bi-phone"></i> +91 8110887964</p>
          </div>

        </div>

        <hr className="my-3" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="text-md-start text-center mb-0">
              © 2025 <strong>Sk-Mart</strong>. All Rights Reserved.
            </p>
          </div>

          <div className="col-md-5 col-lg-4 text-md-end text-center" id="footer-icon">
            <a href="#" className=" me-3"><i className="bi bi-facebook"></i></a>
            <a href="#" className=" me-3"><i className="bi bi-twitter"></i></a>
            <a href="#" className=" me-3"><i className="bi bi-instagram"></i></a>
            <a href="#" className=" me-3"><i className="bi bi-linkedin"></i></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
