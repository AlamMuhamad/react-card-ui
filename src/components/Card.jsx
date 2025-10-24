import React from "react";
import "./Card.css";


function Card({ job }) {
  return (
    <div className="card">
     <img src={job.brandLogo} alt="Company Logo" className="card-logo" />
      <h3 className="company-name">{job.companyName}</h3>
      <p className="post-info">{job.postInfo}</p>
      <h4 className="job-title">{job.jobTitle}</h4>
      <p className="job-details">{job.jobDetails}</p>
      <p className="rate">{job.rate}</p>
      <button className="apply-btn">Apply Now</button>
    </div>
  );
}

export default Card;
