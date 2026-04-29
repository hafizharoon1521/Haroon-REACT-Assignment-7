import { useState } from "react";

const Sidebar = () => {
  const [active, setActive] = useState("Dashboard");

  const links = [
    "Dashboard",
    "Projects",
    "Analytics",
    "Settings",
    "Profile"
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">MyDashboard</h2>

      <ul>
        {links.map((item) => (
          <li
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Sidebar;