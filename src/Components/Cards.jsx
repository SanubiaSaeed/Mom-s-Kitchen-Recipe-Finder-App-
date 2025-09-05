import { useNavigate } from "react-router";

const Card = ({data}) => {
  const navigate= useNavigate();
  return (
    !data ? "Dishes Not Found": data.map((item) => {
        return (
          <>
            <div
              id="Card"
              className="card  col-md-4 mb-4"
              style={{ width: "18rem", marginRight: "80px" }}
            >
              <img src={item.strMealThumb} className="card-img-top"  alt="..." />
              <div className="card-body">
                <h5 className="card-title">{item.strMeal}</h5>

                <button type="button" className="btn btn-outline-danger"

                onClick={ () => {navigate( `/${item.idMeal}`)}}>
                  Recipe
                </button>
              </div>
            </div>
          </>
        );
      }))
};
export default Card;
