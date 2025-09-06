const QuestionCard = ({ question, selectedAnswer, handleAnswerChange }) => {
  return (
    <div className="container">
      <h3>{question.text}</h3>
      {question.options.map(opt => (
        <label key={opt} className="radio-label">
          <input
            type="radio"
            name={question.id}
            value={opt}
            checked={selectedAnswer === opt}
            onChange={() => handleAnswerChange(question.id, opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
};

export default QuestionCard;
