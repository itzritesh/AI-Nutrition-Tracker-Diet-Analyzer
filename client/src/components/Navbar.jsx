import { FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <div className="navbar">

      <h2>AI Nutrition Tracker</h2>

      <div className="profile">

        <FaUserCircle size={30} />

        <span>User</span>

      </div>

    </div>
  );
}

export default Navbar;