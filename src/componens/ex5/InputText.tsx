import React, { useReducer } from 'react';

type State = {
  inputValue: string;
};
type Action = {
  type: 'CHANGE_INPUT';
  payload: string;
};
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'CHANGE_INPUT':
      return { ...state, inputValue: action.payload };
    default:
      return state;
  }
};
export default function InputText() {
  const [state, dispatch] = useReducer(reducer, { inputValue: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'CHANGE_INPUT', payload: e.target.value });
  };
  return (
    <div style={{ padding: '20px' }}>
      <h2>Input change</h2>
      <input
        type="text"
        placeholder="Input change"
        value={state.inputValue}
        onChange={handleChange}
        style={{ padding: '8px', width: '300px' }}
      />
      <p style={{ marginTop: '10px' }}>
         <strong>{state.inputValue}</strong>
      </p>
    </div>
  );
}
