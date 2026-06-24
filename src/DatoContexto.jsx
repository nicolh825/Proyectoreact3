import { createContext, useState } from "react"; 

export const DatoContexto = createContext(); 

export function ProveedorDatos(props) { 
  const [user, setUser] = useState("Nicol Herrera"); 
  const rol = "Estudiante de Software";
  const ciudad = "Bogotá";

  return ( 
    <DatoContexto.Provider value={{ user, setUser, rol, ciudad }}> 
      {props.children} 
    </DatoContexto.Provider> 
  ); 
}