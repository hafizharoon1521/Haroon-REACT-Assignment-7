import DashboardLayout from "./components/DashboardLayout";
import DashboardCard from "./components/DashboardCard";

function App() {
  return (
    <DashboardLayout>
      <div className="grid">

        <DashboardCard
          title="Total Users"
          value="1,204"
          description="Active users this month"
        />

        <DashboardCard
          title="Projects"
          value="32"
          description="Ongoing projects"
        />

        <DashboardCard
          title="Revenue"
          value="$3,200"
          description="Last 30 days"
        />

        <DashboardCard
          title="Sessions"
          value="892"
          description="Live visitors"
        />

      </div>
    </DashboardLayout>
  );
}

export default App;
