import React from "react";
import "./UserCard.css";

function UserCard({user}){
  return(
    <div className="user-card">
      <img
        className="user-card__image"
        src={user.image}
        alt={`${user.firstName} ${user.lastName}`}
      />
      <div className="user-card__content">
        <h3 className="user-card__title">
          {user.firstName} {user.lastName}
        </h3>
        <p className="user-card__text">
          <span className="user-card__label">age:</span> {user.age}
        </p>
        <p className="user-card__text">
          <span className="user-card__label">email:</span> {user.email}
        </p>
        <p className="user-card__text">
          <span className="user-card__label">phone:</span> {user.phone}
        </p>
        <p className="user-card__text">
          <span className="user-card__label">university:</span> {user.university}
        </p>
      </div>
    </div>
  );
}

export default UserCard;