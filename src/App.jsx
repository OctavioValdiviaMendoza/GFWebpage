import Gallery from "./components/Gallery";
import { photos } from "./data/photos";
import "./styles/theme.css";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="decoration decoration-top-left"></div>
      <div className="decoration decoration-top-right"></div>
      <div className="decoration decoration-bottom-left"></div>
      <div className="decoration decoration-bottom-right"></div>

      <div className="title-section">
        <h1 className="main-title">Sarah's and Octavio's</h1>
        <b className="subtitle">1 Year Recap</b>
        <p className="subtitle">I tried to be nice with the pics ;)</p>
      </div>

      <Gallery items={photos} />

      <img
        src="/decorations/Bee.png"
        alt="Bee bottom left"
        className="bees-bottom-left"
      />
      <img
        src="/decorations/Bee.png"
        alt="Bee bottom right"
        className="bees-bottom-right"
      />
    </div>
  );
}

export default App;
