import { NavLink } from "react-router-dom";
import { 
  FiHome, 
  FiShoppingCart, 
  FiBarChart2, 
  FiMapPin, 
  FiGrid 
} from "react-icons/fi";

export default function Sidebar() {
  return (
    <>
      <style>{`
   
        .sidebar {
          width: 80px;
          background-color: #121212;
          padding: 10px 0;
         
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 2px 0 10px rgba(0, 0, 0, 0.5);
          border-right: 1px solid #1e2a3a;
          position: sticky;
          top: 0;
          height: 100vh;
          z-index: 90;
        }

        .sidebar ul {
          list-style: none;
          padding: 0;
          margin: 0;
          width: 100%;
        }

        .sidebar li {
          margin-bottom: 20px;
          text-align: center;
        }

        .sidebar a {
          color: #ffffff;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 8px 0;
          transition: all 0.3s ease;
          font-size: 0.75em;
          font-weight: 500;
        }

        .sidebar a.active {
          color: #00a3a3;
          background: #212121;
          border-radius: 12px;
          margin-left: 8px;
           margin-right: 8px;
        }

        .sidebar a:hover {
          color: teal;
        }

        .sidebar .icon {
          font-size: 20px;
          margin-bottom: 4px;
        }
          .menu-text{
          font-size: 13px;}
      `}</style>

      <aside className="sidebar">
        <ul>
          <li>
            <NavLink to="/dashboard" end>
              <FiHome className="icon" />
              <span className="menu-text">Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/order">
              <FiShoppingCart className="icon" />
              <span className="menu-text">Order</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/analytics">
              <FiBarChart2 className="icon" />
              <span className="menu-text">Analytics</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/tracker">
              <FiMapPin className="icon" />
              <span className="menu-text">Tracker</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/table">
              <FiGrid className="icon" />
              <span className="menu-text">Table</span>
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
}
