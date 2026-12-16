"use client"

import { useEffect, useState } from "react";
import Pin from "./Pin";
import styles from './PinList.module.css';

//agregado pae//
function mezclarPines(array) {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}


export default function PinList({botonOnClick}) {

    const [pines, setPines] = useState([]);

    useEffect(() => {
        fetch('http://localhost:4000/getPinesMain', {
    
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            console.log('Datos', data);
            //agregado pae//
            setPines(mezclarPines(data.pines))
        });

    },[])
    
    return (
        <div className={styles.contenedorPines}>
           {pines.map((pin, index) => {
                return(
                    <Pin key={index} link={pin.link} me_gusta={pin.me_gusta} onclick={() => botonOnClick(pin.id_pin)}>
                    </Pin>
                )
           })} 
        </div>
    );
}