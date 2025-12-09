import { useState } from "react";
import { Button } from "@doto/ui";
import { greet } from "@doto/shared";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Collaborative Doto - Web</h1>
        <p>{greet("Web User")}</p>
        <div className="card">
          <Button onClick={() => setCount((count) => count + 1)}>
            Count is {count}
          </Button>
        </div>
        <p className="read-the-docs">
          Click on the button to increment the counter
        </p>
      </header>
    </div>
  );
}

export default App;
