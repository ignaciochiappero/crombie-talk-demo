import { BottleWine, Home } from "lucide-react";
import HomePage from "../pages/home-page";
import Page1 from "../pages/page-1";

export const ROUTES = [
  {
    label: "home",
    route: "/",
    component: <HomePage />,
    icon: <Home />,
  },

  {
    label: "page-1",
    route: "/page-1",
    component: <Page1 />,
    icon: <BottleWine />,
  },
];
