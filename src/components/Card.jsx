import React from "react";
// import { Users, Clock, TrendingUp, UserCheck } from "lucide-react";
import "./Card.css";



const Card = ({ label, value, icon }) => {
  return (
    <div className="stats-card">
      <div className="stats-icon">{icon}</div>
      <div>
        <p className="stats-label">{label}</p>
        <h2 className="stats-value">{value}</h2>
      </div>
    </div>
  );
};

export default Card;
