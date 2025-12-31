import { useState } from "react";
import styles from "./App.module.css";
import ButtonsContainer from "./components/ButtonsContainer";
import Display from "./components/Display";

function App() {
  const [value, setValue] = useState("");

  const handleButtonClick = (buttonValue) => {
    if (buttonValue === "C") {
      setValue("");
    } else if (buttonValue === "=") {
      const result = eval(value);
      setValue(result);
    } else if (buttonValue === "←") {
      let newValue = value.substring(0, value.length - 1);
      setValue(newValue);
    } else {
      const newDisplayValue = value + buttonValue;
      setValue(newDisplayValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <h1>Calculator</h1>
      <Display value={value} />
      <ButtonsContainer onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;
