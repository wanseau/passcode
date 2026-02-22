import { useState } from 'react';
import './App.css';

function App() {
  // --- STATE MANAGEMENT ---
  const [display, setDisplay] = useState('INPUT CODE'); // Main screen text
  const [input, setInput] = useState('');               // User's typed numbers
  const [pin, setPin] = useState('1234567890');         // The secret PIN
  const [mode, setMode] = useState('NORMAL');           // Modes: NORMAL, VERIFY_OLD, ENTER_NEW
  
  // --- HANDLERS ---

  // 1. Handle Number Clicks
  const handleNum = (num) => {
    // If the screen currently shows a status message (not numbers), clear it first
    const statusMessages = [
      'INPUT CODE', 'OPEN', 'LOCKED', 'ENTER CURRENT CODE', 
      'ENTER NEW CODE', 'INVALID CODE', 'CHANGE CODE SUCCESSFUL', 
      'CODE SHOULD BE 8 DIGITS', 'LANCE JERALD LAXAMANA', 'C-PEITEL3'
    ];

    if (statusMessages.includes(display)) {
      setInput(num.toString());
      setDisplay(num.toString());
    } else {
      const newValue = input + num;
      setInput(newValue);
      setDisplay(newValue);
    }
  };

  // 2. Handle RESET
  const handleReset = () => {
    setInput('');
    setDisplay('ENTER CODE');
    setMode('NORMAL');
  };

  // 3. Handle NAME & SUBJ
  const handleName = () => {
    setInput('');
    setDisplay('LANCE JERALD LAXAMANA'); 
  };

  const handleSubj = () => {
    setInput('');
    setDisplay('C-PEITEL3');
  };

  // 4. Handle PIN Button (Start Change Password Flow)
  const handlePinMode = () => {
    setMode('VERIFY_OLD');
    setInput('');
    setDisplay('ENTER CURRENT CODE');
  };

  // 5. Handle ENTER (The Core Logic)
  const handleEnter = () => {
    // Logic A: Normal Unlock Mode
    if (mode === 'NORMAL') {
      if (input === pin) {
        setDisplay('OPEN');
      } else {
        setDisplay('LOCKED');
      }
      setInput(''); // Clear buffer
    } 
    // Logic B: PIN Change - Step 1 (Verify Old)
    else if (mode === 'VERIFY_OLD') {
      if (input === pin) {
        setMode('ENTER_NEW');
        setDisplay('ENTER NEW CODE');
      } else {
        setDisplay('INVALID CODE');
        // User stays in VERIFY_OLD mode to try again
      }
      setInput('');
    } 
    // Logic C: PIN Change - Step 2 (Save New)
    else if (mode === 'ENTER_NEW') {
      if (input.length >= 8) {
        setPin(input);
        setDisplay('CHANGE CODE SUCCESSFUL');
        setMode('NORMAL');
      } else {
        setDisplay('CODE SHOULD BE 8 DIGITS');
        // User stays in ENTER_NEW mode to try again
      }
      setInput('');
    }
  };

  return (
    <div className="container">
      <div className="locker-body">
        {/* DISPLAY SCREEN */}
        <div className="display-screen">
          {display}
        </div>

        {/* KEYPAD GRID */}
        <div className="keypad-grid">
          {/* Row 1 */}
          <button onClick={() => handleNum(7)}>7</button>
          <button onClick={() => handleNum(8)}>8</button>
          <button onClick={() => handleNum(9)}>9</button>

          {/* Row 2 */}
          <button onClick={() => handleNum(4)}>4</button>
          <button onClick={() => handleNum(5)}>5</button>
          <button onClick={() => handleNum(6)}>6</button>

          {/* Row 3 */}
          <button onClick={() => handleNum(1)}>1</button>
          <button onClick={() => handleNum(2)}>2</button>
          <button onClick={() => handleNum(3)}>3</button>

          {/* Row 4 */}
          <button className="btn-control" onClick={handleReset}>RESET</button>
          <button onClick={() => handleNum(0)}>0</button>
          <button className="btn-enter" onClick={handleEnter}>ENTER</button>

          {/* Row 5 */}
          <button className="btn-info" onClick={handleName}>NAME</button>
          <button className="btn-info" onClick={handleSubj}>SUBJ</button>
          <button className="btn-danger" onClick={handlePinMode}>PIN</button>
        </div>
      </div>
    </div>
  );
}

export default App;
