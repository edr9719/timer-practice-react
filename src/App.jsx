import { useState, useEffect, useRef } from 'react';
import Button from './components/Button';
import Header from './components/Header';

function App() {
  const [time, setTime] = useState(() => {
    return Number(localStorage.getItem('time') || 0);
  });
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);
  const startButtonRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('time', time);
  }, [time]);

  useEffect(() => {
    startButtonRef.current.focus();
  }, [!isRunning]);

  const toggleTimer = () => {
    if (isRunning) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    } else {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(0);
    timerRef.current = null;
    localStorage.removeItem('time');
  };

  return (
    <div className='max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg text-center'>
      <Header label={`⏳ Timer ${time}`} />

      <Button
        ref={startButtonRef}
        onClick={toggleTimer}
        isRunning={isRunning}
        color={`${isRunning ? 'bg-red-500' : 'bg-green-500'}`}
        hover={`${isRunning ? 'hover:bg-red-800' : 'hover:bg-green-600'}`}
        label={isRunning ? 'Pause' : 'Start'}
      />

      <Button
        onClick={resetTimer}
        isRunning={isRunning}
        color='bg-blue-400'
        label='Reset'
        hover='hover:bg-blue-500'
      />
    </div>
  );
}

export default App;
