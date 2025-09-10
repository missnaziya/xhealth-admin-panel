import React, { useEffect, useState } from "react";
import { Typography } from "@material-tailwind/react";
import { StatisticsCard } from "@/widgets/cards";
import { StatisticsChart } from "@/widgets/charts";
import {
  statisticsCardsData as defaultStatisticsCardsData,
  statisticsChartsData,
} from "@/data";
import { ClockIcon } from "@heroicons/react/24/solid";
import { GET_ALL_USERS_PROFILE, GET_ALL_CATEGORIES, GET_ALL_USERS } from "@/utils/Endpoint";
import { fetchHandler } from "@/utils/Api";
import { useLoader } from "@/context/LoaderContext";

export function Home() {
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [statisticsCardsData, setStatisticsCardsData] = useState(defaultStatisticsCardsData);
  const { setLoader } = useLoader();

  // Fetch users and categories data
  const getData = async () => {
    try {
      // Fetch users
      const usersResponse = await fetchHandler(GET_ALL_USERS, "", false, setLoader, "GET");
      const userCount = usersResponse?.data?.users?.length || 0;
      setUsers(usersResponse?.data?.users || []);

      // Fetch categories
      const categoriesResponse = await fetchHandler(GET_ALL_CATEGORIES, "", false, setLoader, "GET");
      const categoriesCount = categoriesResponse?.data?.data?.length || 0;
      setCategories(categoriesResponse?.data?.data || []);

      // Update statisticsCardsData dynamically
      const updatedStats = defaultStatisticsCardsData.map((stat) => {
        if (stat.title === "Total Users") {
          return { ...stat, value: `${userCount}` }; // Replace $53k with user count
        } else if (stat.title === "Total Categories") {
          return { ...stat, value: `${categoriesCount}` }; // Replace 2,300 with category count
        }
        return stat;
      });

      setStatisticsCardsData(updatedStats);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="mt-12">
      <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
        {statisticsCardsData.map(({ icon, title, footer,link, ...rest }) => (
          <StatisticsCard
            link={link}
            key={title}
            {...rest}
            title={title}
            icon={React.createElement(icon, {
              className: "w-6 h-6 text-white",
            })}
            footer={
              <Typography className="font-normal text-blue-gray-600">
                <strong className={footer.color}>{footer.value}</strong>
                &nbsp;{footer.label}
              </Typography>
            }
          />
        ))}
      </div>
      <div className="mb-6 grid grid-cols-1 gap-y-12 gap-x-6 md:grid-cols-2 xl:grid-cols-3">
        {statisticsChartsData.map((props) => (
          <StatisticsChart
            key={props.title}
            {...props}
            footer={
              <Typography
                variant="small"
                className="flex items-center font-normal text-blue-gray-600"
              >
                <ClockIcon strokeWidth={2} className="h-4 w-4 text-blue-gray-400" />
                &nbsp;{props.footer}
              </Typography>
            }
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
