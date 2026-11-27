import { Navigate, type RouteObject } from "react-router-dom";

import MainLayout from "@/layouts/DashBoardLayout";
import ComingSoon from "../protected/ComingSoon";
import HomePage from "@/pages/HomePage";
import { dashboardRouteSegments, routePaths } from "@/routes/routepaths/routePaths";
import { VartalapPage } from "@/pages/VartalapPage";
import { ViberPage } from "@/pages/ViberPage";
import { PostsPage } from "@/pages/PostsPage";
import { TweetPage } from "@/pages/TweetPage";

const dashboardRoutes: RouteObject[] = [
  {
    path: "/dashboard",
    // element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: dashboardRouteSegments.home,
            element: <HomePage />,
          },
          {
            path: dashboardRouteSegments.vartalap,
            element: <VartalapPage />,
          },
          {
            path: dashboardRouteSegments.viber,
            element: <ViberPage />,
          },
          {
            path: dashboardRouteSegments.shop,
            element: <ComingSoon title="Shop" description="Marketplace coming soon." />,
          },
          {
            path: dashboardRouteSegments.posts,
            element: <PostsPage />,
          },
          {
            path: dashboardRouteSegments.settings,
            element: <ComingSoon title="Settings" description="Account settings coming soon." />,
          },
          {
            path: dashboardRouteSegments.profile,
            element: <Navigate to={routePaths.dashboard} replace />,
          },
          {
            path: dashboardRouteSegments.blog,
            element: <TweetPage />,
          },
        ],
      },
    ],
  },
];

export default dashboardRoutes;