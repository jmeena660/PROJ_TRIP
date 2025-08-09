import { BrowserRouter, Routes, Route } from "react-router-dom";
import EntryCard from './components/EntryCard'; 
import FilterScreen from './components/FilterScreen';
import LandingPage from './components/Landingpage';
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100"> 
        <Routes>
          <Route path="/" element={<FilterScreen/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
