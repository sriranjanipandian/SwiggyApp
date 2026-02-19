import { IMAGE_URL } from "../utils/constants";
const RestaurantCard = (props) => {
  const {resData} = props;
  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo, sla } = resData.card.info;
  const deliveryTime = sla?.deliveryTime;
  return(
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img alt="res-logo" className="res-logo" src={IMAGE_URL+cloudinaryImageId}/>
      <h4>{name}</h4>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating}</h4>
      <h4>{deliveryTime}</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
}

export default RestaurantCard;