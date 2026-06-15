import { useState } from "react";

function App() {
  // State to manage the background color and trigger UI updates
  const [color, setColor] = useState("olive");

  return (
    <>
      {/* Apply the selected background color dynamically */}
      <div
        style={{
          // First {} indicates JSX expression, second {} represents a JavaScript object
          backgroundColor: color,
          width: "100%",
          height: "100vh",
        }}
      >
        {/* In production applications, consider rendering buttons dynamically using an array and map() for better scalability and maintainability */}

        <button onClick={() => setColor("orange")}>
          Orange
        </button>

        <button onClick={() => setColor("red")}>
          Red
        </button>

        <button onClick={() => setColor("pink")}>
          Pink
        </button>

        <button onClick={() => setColor("blue")}>
          Blue
        </button>
      </div>
    </>

  );
}

export default App;
