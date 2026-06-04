import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Home</h1>

      <button>
        <Link to="/about">About</Link>
      </button>

      <button>
        <Link to="/people">People</Link>
      </button>
    </div>
  );
}

export default Home;
