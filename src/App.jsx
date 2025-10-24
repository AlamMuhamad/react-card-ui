import React from "react";
import "./App.css";
import Header from "./components/Header";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  const jobOpenings = [
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      companyName: "Tech Company",
      postInfo: "5 days ago",
      jobTitle: "Junior Java Developer",
      jobDetails: "Contract • Remote • Karachi, Pakistan",
      rate: "Per Hour Rate",
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5968/5968282.png",
      companyName: "Innovate Solutions",
      postInfo: "2 days ago",
      jobTitle: "Frontend React Developer",
      jobDetails: "Full-time • On-site • Lahore, Pakistan",
      rate: "Monthly Salary",
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/919/919854.png",
      companyName: "CodeWave Labs",
      postInfo: "1 week ago",
      jobTitle: "Backend Spring Boot Engineer",
      jobDetails: "Full-time • Hybrid • Islamabad, Pakistan",
      rate: "Annual Package",
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5969/5969124.png",
      companyName: "Cloudify Tech",
      postInfo: "3 days ago",
      jobTitle: "DevOps Engineer",
      jobDetails: "Contract • Remote • Karachi, Pakistan",
      rate: "Per Project Rate",
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png",
      companyName: "Pixel Softwares",
      postInfo: "6 days ago",
      jobTitle: "UI/UX Designer",
      jobDetails: "Full-time • On-site • Lahore, Pakistan",
      rate: "Monthly Salary",
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/906/906324.png",
      companyName: "NexGen Systems",
      postInfo: "1 day ago",
      jobTitle: "Full Stack Developer",
      jobDetails: "Internship • Remote • Karachi, Pakistan",
      rate: "Stipend",
    },
  ];

 
  return (
    <>
      <Header />

      <section className="hero-section">
        <div className="parent">
          {jobOpenings.map((job, index) => (
            <Card key={index} job={job} />
          ))}
        </div>
      </section>

      {/* ✅ Only keep this Footer component */}
      <Footer />
    </>
  );
}

export default App;