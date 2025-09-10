import {
  BanknotesIcon,
  UserPlusIcon,
  UsersIcon,
  ChartBarIcon,
} from "@heroicons/react/24/solid";

export const statisticsCardsData = [
  {
    link : "users",
    color: "gray",
    icon: BanknotesIcon,
    title: "Total Users",
    value: "0",
    footer: {
      color: "text-green-500",
      value: "+55%",
      label: "than last week",
    },
  },
  {
    link : "categories",
    color: "gray",
    icon: UsersIcon,
    title: "Total Categories",
    value: "0",
    footer: {
      color: "text-green-500",
      value: "+3%",
      label: "than last month",
    },
  },
  {
    link : "users",
    color: "gray",
    icon: UserPlusIcon,
    title: "New Users",
    value: "3,462",
    footer: {
      color: "text-red-500",
      value: "-2%",
      label: "than yesterday",
    },
  },
  {
    link : "users",
    color: "gray",
    icon: ChartBarIcon,
    title: "Subscriptions",
    value: "$103,430",
    footer: {
      color: "text-green-500",
      value: "+5%",
      label: "than yesterday",
    },
  },
];

export default statisticsCardsData;
