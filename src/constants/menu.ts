import {
  LayoutDashboard,
  Users,
  Calendar,
  UserRound,
} from "lucide-react";

export const MENU_ITEMS = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Patients",
    path: "/patients",
    icon: Users,
  },
  {
    label: "Appointments",
    path: "/appointments",
    icon: Calendar,
  },
  {
    label: "Doctors",
    path: "/doctors",
    icon: UserRound,
  },
];