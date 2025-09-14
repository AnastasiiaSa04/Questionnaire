import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  questions: [
    { id: 1, text: 'Do you like React?', answers: ['Yes', 'No'], selected: null },
    { id: 2, text: 'Do you use Redux?', answers: ['Yes', 'No'], selected: null },
  ],
  submitted: false,
};

const questionnaireSlice = createSlice({
  name: 'questionnaire',
  initialState,
  reducers: {
    answerQuestion: (state, action) => {
      const { id, answer } = action.payload;
      const question = state.questions.find((q) => q.id === id);
      if (question) question.selected = answer;
    },
    submitAnswers: (state) => {
      state.submitted = true;
    },
    reset: (state) => {
      state.questions.forEach((q) => (q.selected = null));
      state.submitted = false;
    },
  },
});

export const { answerQuestion, submitAnswers, reset } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;
