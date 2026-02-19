import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState } from "react";

const Body =() => {

  //React hooks
  const [listOfRestaurant,setListOfRestaurant] = useState([{
    card: {
      info: {
        id: "123456",
        name: "Pizza Paradise",
        cloudinaryImageId: "egbr63ulc8h1zgliivd8",
        locality: "MG Road",
        areaName: "Central District",
        costForTwo: "₹400 for two",
        costForTwoMessage: "₹400 for two",
        cuisines: ["Pizza", "Italian", "Fast Food"],
        avgRating: 4.3,
        avgRatingString: "4.3",
        totalRatingsString: "10K+ ratings",
        sla: {
          deliveryTime: 30,
          lastMileTravel: 3.5,
          lastMileTravelString: "3.5 km",
          slaString: "30 mins",
        },
      },
    },
  },
  {
    card: {
      info: {
        id: "654321",
        name: "Meghana Foods",
        cloudinaryImageId: "b14cd9fc40129fcfb97aa7e621719d07",
        locality: "Marathahalli",
        areaName: "Central District",
        costForTwo: "₹500 for two",
        costForTwoMessage: "₹500 for two",
        cuisines: ["Biriyani", "Lemon Chicken"],
        avgRating: 3.3,
        avgRatingString: "4.3",
        totalRatingsString: "10K+ ratings",
        sla: {
          deliveryTime: 40,
          lastMileTravel: 3.5,
          lastMileTravelString: "3.5 km",
          slaString: "30 mins",
        },
      },
    },
  },
  {
    card: {
      info: {
        id: "789012",
        name: "Burger Hub",
        cloudinaryImageId: "b8672fe52944c3599ea324d99d608300",
        locality: "Indira Nagar",
        areaName: "East District",
        costForTwo: "₹350 for two",
        costForTwoMessage: "₹350 for two",
        cuisines: ["Burgers", "American"],
        avgRating: 4.1,
        avgRatingString: "4.1",
        totalRatingsString: "5K+ ratings",
        sla: {
          deliveryTime: 25,
          lastMileTravel: 2.0,
          lastMileTravelString: "2.0 km",
          slaString: "25 mins",
        },
      },
    },
  }]);
  return(
    <div className = "body">
      <div className = "filter">
        <button className="filter-btn" 
        onClick={() => {
            const filtertheRestaurant = listOfRestaurant.filter((res) => {
                return (res.card.info.avgRating > 4)
            } );
            setListOfRestaurant(filtertheRestaurant);
        }}>
            Top Rated Restaurants</button>
      </div>
      <div className = "res-container">
      {
      //resList.map((data) => (<RestaurantCard key={data.card.info.id} resData={data}/>))
      listOfRestaurant.map((data) => (<RestaurantCard key={data.card.info.id} resData={data}/>))
      }
        
      </div>
    </div>
  )

};

export default Body;