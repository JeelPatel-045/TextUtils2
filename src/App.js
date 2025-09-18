import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';

function App() {

    const [mode ,setMode] = useState('light');
    const [alert ,setAlert] = useState(null);

    const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

    const toggleMode = () =>
    {
      if(mode ==='light')
      {
        setMode('dark');
        document.body.style.backgroundColor = 'grey';
        document.body.style.color = 'white';
        document.title = "TextUtils - Dark Mode";
        showAlert("Dark mode has been enabled", "success");
        
      }
      else{
        setMode('light');
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
        showAlert("Light mode has been enabled", "success");
        document.title = "TextUtils - light Mode";
      
      }
    }

  return (
    <>
      <Navbar title = "Textutils2" mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <TextForm  message = "Enter text to make use of textutils" mode ={mode} toggleMode={toggleMode}/>
      
    </>
  );
}

export default App;
