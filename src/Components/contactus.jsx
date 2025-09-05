import { FaPhone } from "react-icons/fa";
import { SiInstagram } from "react-icons/si";
import { MdOutlineMail } from "react-icons/md";
import "../Components/ContactUs.css"

const ContactUs = () => {
  return (
    <div className="row " id="contactus" style={{ textAlign: "center", marginBottom: "50px" }}>
      <h2 style={{ marginBottom: "30px" }}>Contact Us</h2>
      <div className="col-md-4" style={{paddingLeft: "100px"}}>
        <div className="card" style={{ width: "18rem", textAlign: "center" }}>
          <div className="card-body">
            <h1 className="mb-5">
              <FaPhone />
            </h1>
            <h5>Direct Call us on. <br />
            +9195xxxx087</h5>
           
          </div>
        </div>
      </div>
      <div className="col-md-4" style={{paddingRight: "50px"}}>
        <div className="card" style={{ width: "18rem;" }}>
          <div className="card-body">
            <h1 className="mb-5"><SiInstagram /></h1>
            <h5>Follow us on Instagram.. <br />
            @Moms_kitchen</h5>

          </div>
        </div>
      </div>
      <div className="col-md-4" style={{paddingRight: "100px"}}>
        <div className="card" style={{ width: "18rem;" }}>
          <div className="card-body">
            <h1 className="mb-5"><MdOutlineMail /></h1>
            <h5>Mail us on, <br />
            momskitchen@gmail.com </h5>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ContactUs;
