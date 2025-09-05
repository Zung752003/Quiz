/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAnswer } from "../../services/answersService";
import { getListQuestion } from "../../services/questionService";
import "./result.scss";
import { TiTick } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import { FaRedoAlt } from "react-icons/fa";

function Result() {
  const params = useParams();
  const [dataResult, setDataResult] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApi = async () => {
      const dataAnswers = await getAnswer(params.id);
      const dataQuestions = await getListQuestion(dataAnswers.topicId);

      let resultFinal = [];

      for (let i = 0; i < dataQuestions.length; i++) {
        resultFinal.push({
          ...dataQuestions[i],
          ...dataAnswers.answers.find(
            (item) => item.questionId === dataQuestions[i].id
          ),
        });
      }
      setDataResult(resultFinal);
    };
    fetchApi();
  }, []);

  const correctResult = dataResult.filter(
    (item) => item.answer === item.correctAnswer
  ).length;

  const handleRedo = async () => {
    const response = await getAnswer(params.id);
    navigate(`/quiz/${response.topicId}`, { replace: true });
  };

  return (
    <>
      <div className="my-5 p-3 shadow-md rounded-xl text-gray-700 font-medium dark:shadow-blue-500">
        <h1 className="text-[20px] dark:text-white ">
          Result: {correctResult}/ {dataResult.length}
        </h1>
        <button onClick={handleRedo} className="btn-all mt-4">
          Redo
          <FaRedoAlt className="ml-2" />
        </button>
      </div>
      <div className="result__list p-5 shadow-md rounded-xl text-gray-900 dark:text-white dark:shadow-blue-500 mb-9">
        <form>
          {dataResult.map((item, index) => (
            <div className="result__item" key={item.id}>
              <p className="p-2 font-medium flex">
                Question {index + 1}: {item.question}
                {item.correctAnswer === item.answer ? (
                  <TiTick className="w-7 h-auto result__tag--true" />
                ) : (
                  <IoClose className="w-7 h-auto result__tag--false" />
                )}
              </p>
              {item.answers.map((itemAns, indexAns) => {
                let className = "";
                let checked = false;

                if (item.answer === indexAns) {
                  checked = true;
                  className = "result__item--selected";
                }

                if (item.correctAnswer === indexAns) {
                  className = "result__item--result";
                }

                return (
                  <div className="result__answer" key={indexAns}>
                    <input
                      type="radio"
                      checked={checked}
                      disabled
                      className="mr-2"
                    />
                    <label className={className}>{itemAns}</label>
                  </div>
                );
              })}
            </div>
          ))}
        </form>
      </div>
    </>
  );
}

export default Result;
