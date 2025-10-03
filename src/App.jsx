import React, { useEffect } from "react";
import ExpandableTable from "./components/ExpandableTable";
import useExpandedStore from "./store/useExpandedStore";

const App = () => {
  const { expandedRows, setRow } = useExpandedStore();

  // Cargar estado guardado en localStorage al iniciar
  useEffect(() => {
    const saved = localStorage.getItem("expandedRows");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(parsed).forEach((key) => {
        setRow(key, parsed[key]);
      });
    }
  }, []);

  // Guardar estado cada vez que cambia
  useEffect(() => {
    localStorage.setItem("expandedRows", JSON.stringify(expandedRows));
  }, [expandedRows]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tabla Expandible</h1>
      <ExpandableTable />
    </div>
  );
};

export default App;
