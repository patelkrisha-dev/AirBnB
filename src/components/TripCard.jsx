import React from "react";

import {
  CalendarDays,
  MapPin
} from "lucide-react";

function TripCard({ image, destination, date, members }) {

  return (

    <div className="trip-card">

      <img
        src={image}
        alt={destination}
      />

      <div className="trip-details">

        <h3>{destination}</h3>

        <p>

          <CalendarDays size={15} />

          {date}

        </p>

        <div className="trip-members">

          <MapPin size={15} />

          {members} members

        </div>

      </div>

    </div>

  );

}

export default TripCard;