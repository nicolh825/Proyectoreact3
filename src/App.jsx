import { useState, createContext, useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// ==========================================
// 1. CREACIÓN DE LOS CONTEXTOS (LAS NUBES)
// ==========================================
const DatoContexto = createContext(); 
const ListaContexto = createContext();

// ==========================================
// 2. COMPONENTE VISUAL QUE CONSUME LOS RETOS
// ==========================================
function TodosLosRetos() {
  // Consumimos Reto 1 y Reto 2 (Perfil y Estado)
  const { user, setUser, rol, ciudad } = useContext(DatoContexto);
  
  // Consumimos Reto 3 (Lista de productos)
  const lista = useContext(ListaContexto);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
      
      {/* TARJETA RETO 1 Y RETO 2 */}
      <div style={{ border: '2px solid #7a2bc7', padding: '20px', borderRadius: '10px', width: '100%', maxWidth: '400px', backgroundColor: 'rgba(122, 43, 199, 0.05)' }}>
        <h3 style={{ color: '#b380ff', marginTop: 0 }}>🏁 Reto 1 y 2: Perfil y Estado Global</h3>
        <p>👤 <strong>Nombre:</strong> {user}</p>
        <p>💻 <strong>Rol:</strong> {rol}</p>
        <p>📍 <strong>Ciudad:</strong> {ciudad}</p>
        
        <button 
          onClick={() => setUser(user === "Nicol Herrera" ? "Lucas Herrera" : "Shaira Herrera")}
          style={{ backgroundColor: '#7a2bc7', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}
        >
          Alternar Usuario
        </button>
      </div>

      {/* TARJETA RETO 3 */}
      <div style={{ border: '2px solid #646cff', padding: '20px', borderRadius: '10px', width: '100%', maxWidth: '400px', backgroundColor: 'rgba(100, 108, 255, 0.05)' }}>
        <h3 style={{ color: '#8da2ff', marginTop: 0 }}>📦 Reto 3: Lista de Productos (Catálogo)</h3>
        <div style={{ textAlign: 'left' }}>
          {lista.map((producto) => (
            <div key={producto.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #555', padding: '5px 0' }}>
              <span>🔹 {producto.producto}</span>
              <strong>${producto.precio.toLocaleString()} COP</strong>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ==========================================
// 3. COMPONENTE PRINCIPAL (APP)
// ==========================================
function App() {
  const [count, setCount] = useState(0)
  
  // Estados para el Proveedor de Datos (Reto 2)
  const [user, setUser] = useState("Nicol Herrera"); 
  const rol = "Estudiante de Software";
  const ciudad = "Bogotá";

  // Datos fijos para el Proveedor de Lista (Reto 3)
  const listaProductos = [
    { id: 1, producto: "Portátil", precio: 1000000 },
    { id: 2, producto: "Mouse", precio: 20000 },
    { id: 3, producto: "Memoria USB", precio: 30000 }
  ];

  return (
    // Envolvemos con el primer proveedor
    <DatoContexto.Provider value={{ user, setUser, rol, ciudad }}>
      {/* Envolvemos con el segundo proveedor */}
      <ListaContexto.Provider value={listaProductos}>
        
        <section id="center">
          <div className="hero">
            <img src={heroImg} className="base" width="170" height="179" alt="" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={viteLogo} className="vite" alt="Vite logo" />
          </div>
          <div>
            <h1>Get started</h1>
            <p>
              Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
            </p>
          </div>
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </section>

        {/* Mostramos el componente que dibuja los 3 retos */}
        <TodosLosRetos />

        <div className="ticks"></div>
        <section id="spacer"></section>

      </ListaContexto.Provider>
    </DatoContexto.Provider>
  )
}

export default App