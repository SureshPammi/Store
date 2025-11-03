import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function starRating(rating) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-orange-400 inline -mt-1" />);
    } else if (rating >= i - 0.5) {
      stars.push(
        <FaStarHalfAlt key={i} className="text-orange-400 inline -mt-1" />
      );
    } else {
      stars.push(
        <FaRegStar key={i} className="text-orange-400 inline -mt-1" />
      );
    }
  }
  return stars;
}

export default starRating;
