import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2> Home Page</h2>
      <p>Welcome to Home</p>

      <button className="btn btn-primary m-2" onClick={() => navigate("/about")}>
        Go to About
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

export default Home;
