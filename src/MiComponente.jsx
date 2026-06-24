import React, { useContext } from "react";
// Importamos la nube que acabas de crear
import { DatoContexto } from "../Contexto/DatoContexto"; 

function MiComponente() {
  // Sintonizamos el contexto para sacar el nombre "Nicol Herrera"
  const user = useContext(DatoContexto); 

  return (
    <div style={{ textAlign: "center", margin: "20px", padding: "10px", border: "1px dashed #646cff" }}>
      <h3>¡Hola desde el componente hijo!</h3>
      <p>El nombre traído de la nube es: <strong>{user}</strong></p>
    </div>
  );
}

export default MiComponente;