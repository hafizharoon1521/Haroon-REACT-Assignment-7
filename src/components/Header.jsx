const Header = () => {
  return (
    <div className="header">

      <div className="left">
        <h3>Dashboard</h3>
      </div>

      <div className="right">
        <input
          type="text"
          placeholder="Search..."
          className="search"
        />

        <div className="avatar"></div>
      </div>

    </div>
  );
};

export default Header;