import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav>
        <div>
          <Link to="/">Company Logo</Link>
        </div>
        <div>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/add">Add</NavLink>
          <NavLink to="/update/:id">Update</NavLink>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
