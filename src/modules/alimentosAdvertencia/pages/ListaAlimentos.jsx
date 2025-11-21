import { alimentos } from "../data/alimentos";
import AlimentoCard from "../components/AlimentoCard";

export default function ListaAlimentos() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Alimentos con Advertencias</h1>
      {alimentos.map((item) => (
        <AlimentoCard key={item.id} alimento={item} />
      ))}
    </div>
  );
}