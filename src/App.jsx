import { useContext } from 'react'
import './App.css'
import { ThemeContext } from './context/ThemeContext';
import Header from "./components/Header";
import ThemeCard from "./components/ThemeCard";

function App() {
  const {theme} = useContext(ThemeContext);
  return(
    <div className={`app ${theme}`}>
      <Header/>
      <ThemeCard/>
    </div>
  );

}

export default App
