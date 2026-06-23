import { LayoutDashboard } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";


const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className='flex items-center gap-2'>
        <LayoutDashboard/>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;