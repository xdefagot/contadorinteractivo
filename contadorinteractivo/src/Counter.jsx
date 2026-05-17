import React from 'react';
import { useEffect, useState } from "react";


//componente


const Counter = () => {
    
    const [contador, setContador] = useState(0);
    const [mensaje, setMensaje] = useState('')

// con el useEffect hago un if para que muestre que esta contando
//  es decir que  el contador se inició. con el else si se reestablece dejará de mostrar ese mje
useEffect(() => {
  if (contador > 0) {setMensaje(`Contando: ${contador}`)

  } else {
    setMensaje('');
  }
  
}, [contador] ); 

// en la parte de arriba puse contador entre parentesis para pasar la dependencia al useEffect. 
    
    function sumar() {
    setContador(contador + 1);
  }
    
    const restar = () => {
        if (contador > 0)
        setContador(contador -1)
    }
    
    const reinicio = () => {
        setContador(0)
    }
    
      return (
        <div className= "container">
        <h1 className="h1">mi registro manual y total de personas <p>en mis eventos contratados🧚🏻‍♀️</p></h1>
        <p></p>
        <p>{mensaje}</p>
        <p></p>
        <h2>{contador}</h2>
        <p></p>
        <button className="btn btn-light counter-button counter-text" onClick={sumar}>➕ Sumar</button>
        <button  className="btn btn-light counter-button counter-text" onClick={reinicio}>⏳ Reestablecer</button>
        <button  className="btn btn-light counter-button counter-text" onClick={restar}>➖ Restar</button>
        </div>
      )
    }
    
    export default Counter;
    
