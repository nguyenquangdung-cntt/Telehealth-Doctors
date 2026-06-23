import { useState } from "react";
import Header from "../components/layouts-dashboard/header";
import Sidebar from "../components/layouts-dashboard/sidebar";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-black">
      <Sidebar
        collapsed={collapsed}
      />

      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`absolute top-12 z-50 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white border border-[#0E2683] shadow-lg transition-all ${
          collapsed ? "left-16" : "left-56"
        }`}
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      <div
        className="
          relative z-20
          flex flex-1 flex-col
          rounded-l-3xl
          bg-white
          -ml-4
          shadow-[-8px_0_24px_rgba(0,0,0,0.08)]
          transition-all duration-300
        "
      >
        <Header />

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;