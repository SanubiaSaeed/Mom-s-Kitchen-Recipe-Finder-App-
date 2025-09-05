const Aboutus = () => {
  return (
    <>
      <div className="row"  style={{ textAlign: "center" }}>
        <div
          className="col-md-6 "
          style={{ textAlign: "center", marginTop: "30px" }}
        >
          {" "}
          <h2 className="mb-3" style={{ color: "rgb(241, 54, 54)" }}>
            Our expertise is the perfect companion on your cooking jurney.
          </h2>
          <p>
            At Moms Kitchen Recipe Finder, we believe that food is more than
            just a meal; its a way to connect, share love, and create memories.
            Our mission is to bring the joy of home-cooked meals back into your
            kitchen, no matter how busy life gets. We understand that cooking
            can sometimes feel overwhelming, and finding new recipes that suit
            your taste, diet, or available ingredients can be a challenge. Thats
            why weve created a simple, intuitive platform where you can easily
            browse, search, and discover recipes that match your cravings and
            cooking capabilities. Whether youre a seasoned chef or just starting
            to experiment with cooking, our collection of tried-and-true recipes
            is here to inspire you and bring the comfort of home-cooked meals to
            your table. Each recipe has been carefully curated, offering a
            variety of flavors and styles from across the world, but with that
            warm, familiar touch only Moms kitchen can provide.
          </p>
          <p>
            Our team is made up of passionate food lovers, home cooks, and
            family-oriented individuals who understand the importance of
            delicious meals that nourish both the body and soul. We strive to
            make meal planning easier and more enjoyable by offering
            customizable filters and helpful tips to guide you along the way. We
            know how important it is to have a go-to place for recipes you can
            trust, so weve built a space that feels like an extension of your
            own kitchen. At Moms Kitchen, we hope to inspire you to create
            memorable dishes with love, whether youre cooking for a family
            gathering, a quick weeknight dinner, or a special celebration. With
            every recipe, we aim to help you reconnect with the simple joy of
            cooking, making each meal an experience worth savoring
          </p>
        </div>
        <div className="col-md-6">
          <img src="image05.png" height={"610px"} width={"100%"} alt="" />
        </div>
      </div>
      <div
        style={{ textAlign: "center", marginTop: "50px", marginBottom: "50px" }}
      >
        <h2 className="mb-3">
          Recopes are not just formulas-- <br />
          they are love letters to food.
        </h2>
        <p>
          Each recipe echoes our passion, percision, and patience. Its our{" "}
          <br />
          attention to detail and the tiny tweaks and tests that make our <br />
          recipes truly best in class.
        </p>
      </div>
      <div className="row" style={{ textAlign: "center", marginBottom: "50px" }}>
        <h2>Our Signature Process</h2>
        <p>
          we put every recipe through the same rigorous process, testing and
          retesting every variable and then taking what we have learned to
          create a dish thats the very best in its class.
        </p>
        <div className="col-md-3">
          <div className="card" style={{ width: "18rem" }}>
            <img src="test1.jpg" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5>1- The Five Recipe Test</h5>
              <p className="card-text mb-3">
                First we seek out five existing recipes. we taste and assess
                them, noting qualities we like and any we dont.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card" style={{ width: "18rem" }}>
            <img src="test2.jpg"  className="card-img-top" alt="..." />
            <div className="card-body">
              <h5>2-Our First Draft</h5>
              <p className="card-text mb-3">
                Next, we define goals for our version, and sketch out the most
                promising way to reach them.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card" style={{ width: "18rem" }}>
            <img src="test3.webp" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5>3- Test, Taste, Repeat</h5>
              <p className="card-text mb-3 ">
                Over at leaste six weeks, we test and retest every recipes, learning from our mistakes so we can pass on that
                information to you.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card" style={{ width: "18rem" }}>
            <img src="test4.jpg" width={"191px"}  className="card-img-top" alt="..." />
            <div className="card-body">
              <h5>4- Final, Failproof Results</h5>
              <p className="card-text mb-3 ">
                At last a recipe that wroks perfectly in our kitchen and has
                been tested and approved by thousands of home testers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Aboutus;
