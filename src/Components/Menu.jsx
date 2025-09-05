import { useEffect, useState } from "react";
import "../Components/Menu.css";
import { FaUtensils } from "react-icons/fa6";
import Card from "./Cards";
import MenuIndex from "./MenuIndex";


const Menu = () => {
  
  const [url, seturl] = useState(
    `https:/www.themealdb.com/api/json/v1/1/search.php?f=b`
  );
  const [meals, setMeals] = useState([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data.meals);
        setMeals(data.meals);
        setShow(true);
      })
      .catch("error");
  });

  const setIndex = (alpha) => {
    seturl(`https:/www.themealdb.com/api/json/v1/1/search.php?f=${alpha}`);
  };
  // useEffect(() => {
  //   fetchData();
  // }, );
  // const fetchData = async () => {
  //   try {
  //     const response = await fetch(
  //       `https://themealdb.com/api/json/v1/1/search.php?f=a`
  //     );
  //     if (response.status === 200) {
  //       const data = await response.json();
  //        const meals = data.meals;
  //       setMeals(meals);
  //       setShow(true);
  //     } else {
  //       alert("Unable to fetch meals");
  //     }
  //   } catch {
  //     alert("Unable to fetch meals");
  //   }
  // };

  const [search, setSearch] = useState("");

  const handleSearch = () => {
    seturl(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
  };

  return (
    <>
      <div className="background">
        <div className="content">
          <h1>welcome To Our Recipe Collection</h1>
          <p>Search Mouth-watering Recipes to satisfy your craving.</p>
          <form action="#" className="search-box">
            <input
              type="text"
              className="form-control"
              placeholder="search Recipe..."
              aria-label="Search"
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
            <a href="#Card">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                handleSearch();
              }}
            >
              Search
            </button></a>
          </form>
        </div>
      </div>
      <div className="containerBg" id="menu">
        <div className="container card-list">
          <div className="row categories">
            <h1>
              <FaUtensils style={{ marginRight: "15px" }} />
              Moms Kitchen
              <FaUtensils style={{ marginLeft: "15px" }} />
            </h1>

            <h4> Where Every Dish Tells a story....</h4>
            <div className="row C-list">
              {show ? <Card data={meals} /> : "Dishes not Found!"}
            </div>
          </div>
        </div>
        <div className="indexContainer">
          <MenuIndex alphaIndex={(alpha) => setIndex(alpha)} />
        </div>
      </div>
    </>
  );
};
export default Menu;
