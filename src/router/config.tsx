import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Gym from "../pages/gym/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/gym",
    element: <Gym />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
