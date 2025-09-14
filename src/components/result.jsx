import { useSelector } from 'react-redux';

const Result = () => {
  const { questions, submitted } = useSelector((state) => state.questionnaire);

  if (!submitted) return null;

  return (
    <div style={{ marginTop: 30, padding: 20, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Result:</h2>
      <ul>
        {questions.map((q) => (
          <li key={q.id}>
            {q.text} — <strong>{q.selected || 'No answer'}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Result;
