import "./App.css";
import { CharacterCounter } from "./components/CharacterCounter/CharacterCounter";

function App() {
  return (
    <>
      <div >
        <h1 >
          Character Counter
        </h1>

        <CharacterCounter minWords={25} maxWords={100} />
      </div>
    </>
  );
}

export default App;
