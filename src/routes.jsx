import {
  HomeIcon,
  UserCircleIcon,
  TableCellsIcon,
  InformationCircleIcon,
  ServerStackIcon,
  RectangleStackIcon,
  XCircleIcon,
  WrenchIcon,
  WrenchScrewdriverIcon,
  SwatchIcon,
  Cog6ToothIcon,
  UsersIcon,
  UserGroupIcon,
  AcademicCapIcon,
  CogIcon,
  ShieldCheckIcon,
  ListBulletIcon,
  Squares2X2Icon,
  TagIcon,
  DocumentTextIcon,
  ChatBubbleLeftEllipsisIcon,
  ChatBubbleLeftRightIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  CheckBadgeIcon,
  StarIcon,
} from "@heroicons/react/24/solid";
import { Home, Profile, Tables, Notifications } from "@/pages/dashboard";
import { SignIn, SignUp } from "@/pages/auth";
import Categories from "./pages/categories/categories";
import UserProfile from "./pages/dashboard/userProfile";
import ProfileQuestions from "./pages/dashboard/profileQuestions";
import Content from "./pages/dashboard/content";
import Setting from "./pages/dashboard/setting";
import Review from "./pages/dashboard/ReviewOptions";
import ReviewOptions from "./pages/dashboard/ReviewOptions";


const icon = {
  className: "w-5 h-5 text-inherit",
};

export const routes = [
  {
    layout: "dashboard",
    pages: [
      {
        icon: <HomeIcon {...icon} />,
        name: "dashboard",
        path: "/",
        element: <Home />,
      },
      {
        icon: <UserCircleIcon {...icon} />,
        name: "My profile",
        path: "/profile",
        element: <Profile />,
      },
      {
        icon: <UsersIcon {...icon} />,
        name: "Users List",
        path: "/users",
        element: <Tables />,
      },
      {
        icon: <UserGroupIcon {...icon} />,
        name: "User profile Q/A",
        path: "/user-profile",
        element: <UserProfile />,
      },
      // {
      //   icon: <InformationCircleIcon {...icon} />,
      //   name: "notifications",
      //   path: "/notifications",
      //   element: <Notifications />,
      // },
      {
        icon: <ListBulletIcon {...icon} />,
        name: "Questions",
        path: "/Profile-questions",
        element: <ProfileQuestions />,
      },
      {
        icon: <Squares2X2Icon {...icon} />,
        name: "Counselling Category List",
        path: "/categories",
        element: <Categories />,
      },
      {
        icon: <DocumentTextIcon {...icon} />,
        name: "Counselling Content List",
        path: "/content",
        element: <Content />,
      },
      {
        icon: <StarIcon className="h-5 w-5"/>,
        // icon: <CheckBadgeIcon className="h-5 w-5"/>,
        // icon: <ChatBubbleOvalLeftEllipsisIcon className="h-5 w-5"/>,
        // icon: <ChatBubbleLeftRightIcon className="h-5 w-5"/>,
        // icon: <ChatBubbleLeftEllipsisIcon className="h-5 w-5"/>,
        name: "Review Options",
        path: "/review-options",
        element: <ReviewOptions />,
      },
      {
        icon: <Cog6ToothIcon className="h-5 w-5"/>,
        name: "Control Panel",
        path: "/control-panel",
        element: <Setting />,
      },
    ],
  },

  
  {


    layout: "auth",
    pages: [
      {
        // icon: <ServerStackIcon {...icon} />,
        name: "",
        path: "/sign-in",
        element: <SignIn />,
      },
      {
        // icon: <RectangleStackIcon {...icon} />,
        name: "",
        path: "/sign-up",
        element: <SignUp />,
      },
    ],
  },
];

export default routes;
