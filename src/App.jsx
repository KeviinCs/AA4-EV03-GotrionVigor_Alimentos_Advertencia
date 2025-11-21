import { useState } from "react";

function App() {
  const [alimentos, setAlimentos] = useState([
    { nombre: "Gaseosa", advertencia: "Alto en azúcar" },
    { nombre: "Papas fritas", advertencia: "Alto en grasas saturadas" },
  ]);

  const [nuevoAlimento, setNuevoAlimento] = useState("");
  const [nuevaAdvertencia, setNuevaAdvertencia] = useState("");

  const agregarAlimento = (e) => {
    e.preventDefault();

    if (nuevoAlimento.trim() === "" || nuevaAdvertencia.trim() === "") {
      alert("Por favor completa ambos campos.");
      return;
    }

    const alimento = {
      nombre: nuevoAlimento,
      advertencia: nuevaAdvertencia,
    };

    setAlimentos([...alimentos, alimento]);
    setNuevoAlimento("");
    setNuevaAdvertencia("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Módulo: Alimentos con Advertencias</h1>

      {/* FORMULARIO */}
      <form onSubmit={agregarAlimento}
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          maxWidth: "400px"
        }}
      >
        <h3>Agregar un nuevo alimento</h3>

        <label>Nombre del alimento</label>
        <input
          type="text"
          value={nuevoAlimento}
          onChange={(e) => setNuevoAlimento(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <label>Advertencia</label>
        <input
          type="text"
          value={nuevaAdvertencia}
          onChange={(e) => setNuevaAdvertencia(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            width: "100%",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Agregar alimento
        </button>
      </form>

      {/* LISTA */}
      <h2>Lista de alimentos</h2>

      <ul>
        {alimentos.map((alimento, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <strong>{alimento.nombre}</strong> — 
            <span style={{ color: "red", marginLeft: "5px" }}>
              {alimento.advertencia}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
