import { Link } from "react-router-dom";
import "./Topic.scss";
import { useEffect, useState } from "react";
import { getListTopic } from "../../services/topicService";
import { LuBookA } from "react-icons/lu";

function Topic() {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      const response = await getListTopic();
      setTopics(response);
    };
    fetchApi();
  }, []);

  return (
    <>
      <div className="flex-center max-sm:flex-wrap my-24">
        {topics.map((item) => (
          <div
            className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 mr-2 last:mr-0 max-sm:first:mt-0 max-sm:mt-10"
            key={item.id}
          >
            <div>
              <img
                className="rounded-t-lg aspect-[4/3] object-cover h-52 w-full"
                src={item.thumbnail}
                alt=""
              />
            </div>
            <div className="p-5">
              <div>
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {item.name}
                </h5>
              </div>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021
                so far, in reverse chronological order.
              </p>
              <Link
                to={`/quiz/${item.id}`}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Do Homework
                <LuBookA className="ml-1 w-5 h-auto" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Topic;
