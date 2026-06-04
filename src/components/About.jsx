import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <h1>About</h1>

      <button>
        <Link to="/">Home</Link>
      </button>

      <button>
        <Link to="/people">People</Link>
      </button>
    </div>
  );
}

export default About;
