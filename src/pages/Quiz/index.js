/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTopic } from "../../services/topicService";
import { getListQuestion } from "../../services/questionService";
import { getCookie } from "../../helpers/cookie";
import { createAnswer } from "../../services/quizService";

function Quiz() {
  const params = useParams();
  const [dataTopic, setDataTopic] = useState();
  const [dataQuestion, setDataQuestion] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApi = async () => {
      const response = await getTopic(params.id);
      setDataTopic(response);
    };
    fetchApi();
  }, []);

  useEffect(() => {
    const fetchApi = async () => {
      const response = await getListQuestion(params.id);
      setDataQuestion(response);
    };
    fetchApi();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    //create "answers" in answers on database
    const selectedAnswers = [];
    for (let i = 0; i < e.target.elements.length; i++) {
      if (e.target.elements[i].checked) {
        const name = e.target.elements[i].name;
        const value = e.target.elements[i].value;

        selectedAnswers.push({
          questionId: parseInt(name),
          answer: parseInt(value),
        });
      }
    }

    //create "options" like answers on database, then using method "post" -> add new answers in answers on database.
    let options = {
      userId: parseInt(getCookie("id")),
      topicId: parseInt(params.id),
      answers: selectedAnswers,
    };

    const response = await createAnswer(options);
    if (response) {
      navigate(`/result/${response.id}`);
    }
  };

  return (
    <>
      <div className="my-5 p-3 shadow-md dark:shadow-blue-500 rounded-xl text-gray-700 font-medium">
        <h1 className="text-[20px] dark:text-white">
          Test Topic: {dataTopic && <>{dataTopic.name}</>}
        </h1>
      </div>
      <div className="form-quiz p-5 shadow-md dark:shadow-blue-500 rounded-xl text-gray-900 mb-6 dark:text-white">
        <form onSubmit={handleSubmit}>
          {dataQuestion.map((item, index) => (
            <div className="form-quiz__item" key={item.id}>
              <p className="p-2 font-medium flex">
                Question {index + 1}: {item.question}
              </p>
              {item.answers.map((itemAns, indexAns) => (
                <div className="form-quiz__answer" key={indexAns}>
                  <input
                    className="mr-2"
                    type="radio"
                    name={item.id}
                    value={indexAns}
                    id={`quiz-${item.id}-${indexAns}`}
                  />
                  <label htmlFor={`quiz-${item.id}-${indexAns}`}>
                    {itemAns}
                  </label>
                </div>
              ))}
            </div>
          ))}
          <button className="btn-all mt-6" type="submit">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default Quiz;
