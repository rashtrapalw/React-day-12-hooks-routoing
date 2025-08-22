import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2>ℹ About Page</h2>
     

      <button className="btn btn-primary m-2" onClick={() => navigate("/services")}>
        Go to Services
      </button>
      <button className="btn btn-secondary m-2" onClick={() => navigate(1)}>
        Forward
      </button>
      <button className="btn btn-dark m-2" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
};

export default About;
