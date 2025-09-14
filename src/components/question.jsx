import { useDispatch } from 'react-redux';
import { answerQuestion } from '../features/questionnaireSlice.js';

const Question = ({ question }) => {
  const dispatch = useDispatch();

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>{question.text}</h3>
      {question.answers.map((ans) => (
        <button
          key={ans}
          onClick={() => dispatch(answerQuestion({ id: question.id, answer: ans }))}
          style={{
            marginRight: 10,
            padding: '5px 15px',
            backgroundColor: question.selected === ans ? '#4caf50' : '#e0e0e0',
            color: question.selected === ans ? '#fff' : '#000',
            border: 'none',
            borderRadius: 5,
            cursor: 'pointer',
          }}
        >
          {ans}
        </button>
      ))}
    </div>
  );
};

export default Question;
