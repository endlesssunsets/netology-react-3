import "./App.css";
import Listing from "./components/Listing";
import data from "./data";


function App() {
  const escaped_data = data.replace(/[\u0000-\u001F\u007F-\u009F]/g, (match) => `\\\\${match.substring(1)}`);
  const items = JSON.parse(escaped_data);
  return <Listing items={items} />;
}

export default App
