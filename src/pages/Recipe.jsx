import { useState } from "react";
import "../Components/Recipe.css";
import { useParams } from "react-router";
import { FaUtensils } from "react-icons/fa6";

let vId = "";
const Recipe = () => {
  const { mealid } = useParams();
  const [items, setItems] = useState();

  const getInfo = async () => {
    const get = await fetch(
      `https://themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
    );
    const jsonData = await get.json();
    setItems(jsonData.meals[0]);
  };

  if (items != "") {
    getInfo();
  }

  if (items) {
    const url = items.strYoutube;
    const str = url.split("=");
    vId = str[str.length - 1];
  }

  return (
    <div>
      {!items ? (
        "Recipe Not Found!"
      ) : (
        <>
          <div className="row recipeSection">
            <div style={{ textAlign: "center" }}>
              <h1>
                <FaUtensils style={{ marginRight: "15px" }} />
                Moms Kitchen
                <FaUtensils style={{ marginLeft: "15px" }} />
              </h1>
              <h5 style={{ marginBottom: "50px" }}>
                {" "}
                Savor the Moments, One Recipe at a Time.{" "}
              </h5>
            </div>
            <div className="col-md-5 image">
              <div style={{ marginLeft: "50px" }}>
                <img
                  src={items.strMealThumb}
                  height={"500px"}
                  width={"auto"}
                  alt=""
                />
              </div>
            </div>
            <div className="col-md-7" style={{ paddingLeft: "90px" }}>
              <h2 style={{ color: "rgb(241, 54, 54)" }}>{items.strMeal}</h2>
              <h6 style={{ color: "rgb(241, 54, 54)" }}>
                Its a {items.strArea} cusine.{" "}
              </h6>
              <h4 style={{ marginTop: "30px" }}>
                Ingredients And Measurements
              </h4>
              <ul style={{ listStyle: "none" }}>
                <li>
                  {items.strIngredient1} {items.strMeasure1}
                </li>
                <li>
                  {items.strIngredient2} {items.strMeasure2}
                </li>
                <li>
                  {items.strIngredient3} {items.strMeasure3}
                </li>
                <li>
                  {items.strIngredient4} {items.strMeasure4}
                </li>
                <li>
                  {items.strIngredient5} {items.strMeasure5}
                </li>
                <li>
                  {items.strIngredient6} {items.strMeasure6}
                </li>
                <li>
                  {items.strIngredient7} {items.strMeasure7}
                </li>
                <li>
                  {items.strIngredient8} {items.strMeasure8}
                </li>
                <li>
                  {items.strIngredient9} {items.strMeasure9}
                </li>
                <li>
                  {items.strIngredient10} {items.strMeasure10}
                </li>
                <li>
                  {items.strIngredient11} {items.strMeasure11}
                </li>
                <li>
                  {items.strIngredient12} {items.strMeasure12}
                </li>
                <li>
                  {items.strIngredient13} {items.strMeasure13}
                </li>
                <li>
                  {items.strIngredient14} {items.strMeasure14}
                </li>
              </ul>
            </div>
          </div>
          <div className="Instructions mx-5">
            <h2 style={{ color: "rgb(241, 54, 54)" }}>Instructions</h2>
            <p> {items.strInstructions}</p>
          </div>
          <div className="YoutubeVideo " style={{ color: "rgb(241, 54, 54)" }}>
            <h2>Cook with us.</h2>
            <h3 style={{ marginBottom: "30px" }}> And Join us on YouTube..</h3>
            <iframe src={`https://www.youtube.com/embed/${vId}`}></iframe>
          </div>
        </>
      )}
    </div>
  );
};
export default Recipe;
