export default function AlimentoCard({ alimento }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      borderRadius: "8px",
      marginBottom: "10px",
      backgroundColor: "#f9f9f9"
    }}>
      <h3>{alimento.nombre}</h3>
      <p><strong>Categoría:</strong> {alimento.categoria}</p>
      <p style={{ color: "red" }}>
        <strong>Advertencia:</strong> {alimento.advertencia}
      </p>
    </div>
  );
}