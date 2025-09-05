import { FaUtensils } from "react-icons/fa6";
import { useNavigate } from "react-router";
const Header = () => {
  const navigate = useNavigate();
  return (
    <nav
      className="navbar navbar-expand-lg  bg-dark border-bottom border-body"
      data-bs-theme="dark"
    >
      <div className="container-fluid">
        <h2 style={{fontSize: "xxxl"}}>
          {" "}
          <a
           
            className="navbar-brand"
            href="#"
          > <FaUtensils  style={{marginRight: "15px"}}/>
            Moms Kitchen
            <FaUtensils style={{marginLeft: "15px"}} />
          </a>
        </h2>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse " style={{marginLeft: "300px"}} id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item me-4">
              <a className="nav-link active"  href="#" onClick={() => {navigate("/")}}>
                Home
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#menu">
                Menu
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#menu"  >
                Recipes
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#aboutus" onClick={() => {navigate("/aboutus")}}  >
                About us
              </a>
            </li>
            <li className="nav-item me-4">
              <a className="nav-link" href="#contactus">
                Contact us
              </a>
            </li>
          </ul>
         
           
            <button className="btn btn-outline-light" type="submit">
              login
            </button>
          
        </div>
      </div>
    </nav>
  );
};
export default Header;
