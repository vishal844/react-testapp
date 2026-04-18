import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Reducer Counter</h2>
      <p>Current Count: <strong>{state.count}</strong></p>
      <button onClick={() => dispatch({ type: 'increment' })} style={{ marginRight: '10px' }}>
        Increment
      </button>
      <button onClick={() => dispatch({ type: 'decrement' })} style={{ marginRight: '10px' }}>
        Decrement
      </button>
      <button onClick={() => dispatch({ type: 'reset' })}>
        Reset
      </button>
    </div>
  );
}

export default ReducerCounter;
