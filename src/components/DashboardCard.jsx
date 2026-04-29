const DashboardCard = ({ title, value, description, children }) => {
  return (
    <div className="card">
      <div className="card-top">
        <h4>{title}</h4>
      </div>

      <div className="card-value">
        {value}
      </div>

      <div className="card-desc">
        {description}
      </div>

      <div className="card-children">
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;

