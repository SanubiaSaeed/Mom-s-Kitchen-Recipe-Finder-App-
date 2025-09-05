import { useNavigate } from "react-router";

const ChooseUs = () => {
  const navigate = useNavigate();
  return (
    <div id="aboutus" className="row ">
      <div className="col-md-5">
        <div style={{ marginLeft: "50px", marginTop: "50px" }}>
          <img src="image01.webp" width={"500px"} height={"370px"} alt="" />
        </div>
      </div>
      <div className="col-md-7" style={{ marginTop: "50px" }}>
        <h2>Why Choose us ?</h2>
        <p>
          {" "}
          We make discovering your next meal effortless. Our platform offers a
          wide variety of recipes, from quick weeknight dinners to elaborate
          holiday feasts. With easy-to-follow instructions, ingredient lists,
          and helpful tips, cooking has never been more fun. We cater to all
          diets and preferences, whether youre vegan, gluten-free, or craving
          comfort food. Our intuitive search filters allow you to find recipes
          based on ingredients you have at home or dietary restrictions. Plus,
          we regularly update our collection to keep your culinary adventures
          fresh. Choose us for an inspiring, hassle-free cooking experience
          every time.
        </p>
        <p>
          Our community of food lovers shares their best tips and tricks, <br />
          ensuring you never run out of meal inspiration.
        </p>
        <button type="button" className="btn btn-outline-success" onClick={() => { navigate("/aboutus")}} >
          learn more
        </button>
      </div>
    </div>
  );
};
export default ChooseUs;
