import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";

const mockQuestions = [
  { id: 1, text: "What is 2+2?", options: ["3", "4", "5"] },
  { id: 2, text: "Capital of France?", options: ["Paris", "Rome", "London"] }
];

const Exam = () => {
  const { user } = useContext(AuthContext);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => setQuestions(mockQuestions), []);
  useEffect(() => {
    const interval = setInterval(() => console.log("Auto-saving:", answers), 30000);
    return () => clearInterval(interval);
  }, [answers]);

  const handleAnswerChange = (id, ans) => setAnswers({ ...answers, [id]: ans });
  const handleTimeUp = () => currentQuestion < questions.length - 1 && setCurrentQuestion(prev => prev + 1);
  const handleSubmit = () => alert("Exam submitted! Answers: " + JSON.stringify(answers));

  if (!user) return <div className="container">Please login first</div>;

  return (
    <div className="container">
      <h1>Exam - {user.username}</h1>
      <div className="timer">
        <Timer seconds={30} onTimeUp={handleTimeUp} />
      </div>
      {questions.length > 0 && (
        <>
          <QuestionCard
            question={questions[currentQuestion]}
            selectedAnswer={answers[questions[currentQuestion].id]}
            handleAnswerChange={handleAnswerChange}
          />
          <div className="exam-nav">
            <button
              className="secondary"
              disabled={currentQuestion === 0}
              onClick={() => setCurrentQuestion(prev => prev - 1)}
            >
              Previous
            </button>
            {currentQuestion === questions.length - 1 ? (
              <button className="primary" onClick={handleSubmit}>Submit</button>
            ) : (
              <button className="primary" onClick={() => setCurrentQuestion(prev => prev + 1)}>Next</button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Exam;
