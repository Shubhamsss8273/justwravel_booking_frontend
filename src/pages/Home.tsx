import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="hero-container">
      <h1 className="welcome-text">Welcome to booking application</h1>
      <p className="sub-line">Plan your next journey with ease.</p>

      <div className="button-group">
        <button className="btn btn-primary" onClick={() => navigate("/list")}>
          View Bookings
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/create")}
        >
          New Reservation
        </button>
      </div>
    </div>
  );
};

export default Home;
