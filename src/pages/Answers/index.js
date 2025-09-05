import { useEffect, useState } from "react";
import { getAnswerByUserId } from "../../services/answersService";
import { getListTopic } from "../../services/topicService";
import { Link } from "react-router-dom";
import "./answers.scss";
import { BiDetail } from "react-icons/bi";

function Answers() {
  const [dataAnswers, setDataAnswers] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      const answerByUserId = await getAnswerByUserId();
      const topic = await getListTopic();

      const result = [];

      for (let i = 0; i < answerByUserId.length; i++) {
        result.push({
          ...topic.find((item) => item.id === answerByUserId[i].topicId),
          ...answerByUserId[i],
        });
      }

      setDataAnswers(result);
    };
    fetchApi();
  }, []);

  return (
    <>
      {dataAnswers.length > 0 && (
        <div className="relative overflow-x-auto mt-24 mb-24 rounded-lg">
          <table className="table-auto container border-collapse text-center text-lg rtl:text-right text-gray-700 dark:text-gray-400">
            <thead className="text-xl text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400 border-b">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Topic name</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {dataAnswers.map((item) => (
                <tr
                  key={item.id}
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {item.id}
                  </td>
                  <td className="px-6 py-4 ">{item.name}</td>
                  <td className="px-6 py-4 ml-60">
                    <Link
                      to={"/result/" + item.id}
                      className="flex-center bg-blue-500 p-2 rounded-lg text-white font-medium hover:bg-sky-400 transition-all w-40"
                    >
                      See Dtails
                      <BiDetail className="ml-3 w-5 h-auto" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default Answers;
