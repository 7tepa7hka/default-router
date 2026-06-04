import { Link } from "react-router-dom";

function People() {
  return (
    <div>
      <h1>People</h1>

      <button>
        <Link to="/">Home</Link>
      </button>

      <button>
        <Link to="/about">About</Link>
      </button>
    </div>
  );
}

export default People;
