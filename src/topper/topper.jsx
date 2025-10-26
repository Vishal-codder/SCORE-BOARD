import { useState } from "react";
import './topper.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faUserGroup, faBolt } from '@fortawesome/free-solid-svg-icons';
function Topper({driver}) {
       if (!driver) return null;
  return (
         <div className="topper">
      <div className="first cursor-target">
        <FontAwesomeIcon icon={faTrophy} className="i" />
        <p>Race Leader :</p>
        <h3>{driver.name}</h3>
      </div>
      <div className="second cursor-target">
        <FontAwesomeIcon icon={faUserGroup} className="ii"/>
        <p>Total Teams :</p>
        <h3>80</h3>
      </div>
      <div className="third cursor-target">
        <FontAwesomeIcon icon={faBolt} className="i"/>
        <p>Top Speed :</p>
        <h3>{driver.points} km/h</h3>
      </div>
    </div>
    )

}
export default Topper;