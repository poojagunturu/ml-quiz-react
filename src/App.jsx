import { useState } from 'react';
import './css/App.css';
import Cards from './Cards.jsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>This or That</h1>
      <Cards />
    </>
  )
};

export default App;
