// Import the format function from date-fns
import { format } from "date-fns";

// Import CSS for styling
import "./App.css";

function App() {
  // Create a new Date object for the current date and time
  const now = new Date();

  return (
    <div className="clock-container">
      <h1>🕒 Color Clock</h1>

      {/* Display formatted date and time */}
      <p className="clock-time">
        {format(now, "EEEE, MMMM do yyyy, h:mm:ss a")}
      </p>
    </div>
  );
}

export default App;