import { useState } from "react";

function App() {
  // State variable to store the current background color
  // Updating this state automatically re-renders the UI
  const [color, setColor] = useState("olive");

  return (
    <>
      {/* Apply the selected color as the page background */}
      <div
        className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        {/* Container for color buttons */}
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          
          {/* Button toolbar */}
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">

            {/* Red button */}
            <button
              onClick={() => setColor("red")} // onClick expects a function; setColor("red") runs when clicked
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "red" }}
            >
              Red
            </button>

            {/* Green button */}
            <button
              onClick={() => setColor("green")}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "green" }}
            >
              Green
            </button>

            {/* Blue button */}
            <button
              onClick={() => setColor("blue")}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "blue" }}
            >
              Blue
            </button>

            {/* Yellow button */}
            <button
              onClick={() => setColor("yellow")}
              className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
              style={{ backgroundColor: "yellow" }}
            >
              Yellow
            </button>

            {/* Purple button */}
            <button
              onClick={() => setColor("purple")}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "purple" }}
            >
              Purple
            </button>

          </div>
        </div>
      </div>
    </>
  );
}

export default App;
