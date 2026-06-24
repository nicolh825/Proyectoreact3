import React, { useContext } from "react";
import { DatoContexto } from "./DatoContexto";
import { ListaContexto } from "./ListaContexto";

export function TodosLosRetos() {
  const { user, setUser, rol, ciudad } = useContext(DatoContexto);
  const lista = useContext(ListaContexto);

  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
      
      <div style={{ border: "2px solid #7a2bc7", padding: "20px", borderRadius: "10px", width: "100%", maxWidth: "400px", backgroundColor: "rgba(122, 43, 199, 0.05)", color: "white" }}>
        <h3 style={{ color: "#b380ff", marginTop: 0 }}>🏁 Reto 1 y 2: Perfil y Estado Global</h3>
        <p>👤 <strong>Nombre:</strong> {user}</p>
        <p>💻 <strong>Rol:</strong> {rol}</p>
        <p>📍 <strong>Ciudad:</strong> {ciudad}</p>
        
        <button 
          onClick={() => setUser(user === "Nicol Herrera" ? "Sergio Garzón" : "Nicol Herrera")}
          style={{ backgroundColor: "#7a2bc7", color: "white", padding: "8px 12px", border: "none", borderRadius: "5px", cursor: "pointer", width: "100%", fontWeight: "bold" }}
        >
          Alternar Usuario Swapper
        </button>
      </div>

      <div style={{ border: "2px solid #646cff", padding: "20px", borderRadius: "10px", width: "100%", maxWidth: "400px", backgroundColor: "rgba(100, 108, 255, 0.05)", color: "white" }}>
        <h3 style={{ color: "#8da2ff", marginTop: 0 }}>📦 Reto 3: Lista de Productos (Catálogo)</h3>
        <div style={{ textAlign: "left" }}>
          {lista.map((producto) => (
            <div key={producto.id} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed #555", padding: "5px 0" }}>
              <span>🔹 {producto.producto}</span>
              <strong>${producto.precio.toLocaleString()} COP</strong>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}