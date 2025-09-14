import { useSelector, useDispatch } from 'react-redux';
import Question from './components/question.jsx';
import Result from './components/result.jsx';
import { submitAnswers, reset } from './features/questionnaireSlice.js';

const App = () => {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.questionnaire.questions);
  const submitted = useSelector((state) => state.questionnaire.submitted);

  return (
    <div style={{ maxWidth: 500, margin: '50px auto', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1>Questionnaire</h1>

      {questions.map((q) => (
        <Question key={q.id} question={q} />
      ))}

      <button
        onClick={() => dispatch(submitted ? reset() : submitAnswers())}
        style={{
          marginTop: 20,
          padding: '10px 20px',
          backgroundColor: '#1976d2',
          color: '#fff',
          border: 'none',
          borderRadius: 5,
          cursor: 'pointer',
        }}
      >
        {submitted ? 'Reset' : 'Submit'}
      </button>

      <Result />
    </div>
  );
};

export default App;

