import React, { useState } from 'react';
import styles from './App.module.css';


const App   = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log('botão clicado');
    setCount(count + 1);
  };

    return(
        <div className={styles.containerPrincipal}>
          
        <div>
        <h1 className={styles.meuTitulo}>
          JOÃO VICTOR GOMES</h1>
        <p>26 ANOS DE IDADE</p>
        </div>

        <div>
          <h1>clique no botão</h1>
          <p>voc^clicou no botão {count} vezes(s)</p>
          <button onClick={handleClick}>clic</button>
        </div>
        </div>
      

    );
};
export default App;
