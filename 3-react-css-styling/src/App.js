import React from 'react';
import './App.css';

function App() {
  const inlineStyle = {
    color: 'purple',
    fontSize: '20px',
    border: '1px solid black',
    padding: '10px',
  };

  return (
    <div className="App">
      <header className="header">
        <h1>CSS Styling in React</h1>
      </header>
      <div className="content">
        <h2>External CSS</h2>
        <p className="external-style">
          This paragraph is styled using an external CSS file.
        </p>

        <h2>Inline CSS</h2>
        <p style={{ color: 'red', backgroundColor: 'lightgray', padding: '10px' }}>
          This paragraph is styled using inline CSS.
        </p>

        <h2>CSS as a JavaScript Object</h2>
        <p style={inlineStyle}>
          This paragraph is styled using a JavaScript object.
        </p>
      </div>
    </div>
  );
}

export default App;
