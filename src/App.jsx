import React, { useState } from "react";
// Utilise l'import principal pour éviter les erreurs de résolution Vite
import ReactPlayer from "react-player";
import './App.css'

const App = () => {
  return (
    <div style={{ padding: "20px", display: "flex", flexDirection:'column'   , justifyContent: "space-between" , alignItems:'center' }}>
   
      <Calculatrice/>
    </div>
  );
};



const Calculatrice = () => {
  const [screen, setScreen] = useState(''); // On commence avec un écran vide
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  const signals = ['*', '/', '-', '+'];

  function display(value) {
    // On ajoute la nouvelle valeur à ce qui existe déjà sur l'écran
    setScreen(prevScreen => prevScreen + value.toString());
  }

  
  function calcule(){
    try{
      const result = eval(screen);
      setScreen(result.toString())
    }catch(erreur){
      setScreen('Caracteres invalides');
      setTimeout(()=> setScreen(''), 1500);
    }

  }

  return (
    <div className="calculatrice" >
      {/* On utilise onChange pour éviter l'erreur de React sur un input avec value sans handler */}
      <input 
        type="text" 
        value={screen} 
        readOnly 
       
      />
      
      <div className="clavier">
        {numbers.map(num => (
          <button 
            key={num} 
            onClick={() => display(num)} // Correction ici : on passe le chiffre
          >
            {num}
          </button>
        ))}
            {signals.map(sign => (
          <button 
            key={sign} 
            onClick={() => display(sign)} // Correction ici : on passe le chiffre
          >
          { sign}
          </button>
        ))}
        <button onClick={() => setScreen('')}>Clear</button>
      </div>
      <button onClick={calcule} className="egale">=</button>

    </div>
  );
};


export default App;