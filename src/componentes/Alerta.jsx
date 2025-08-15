// Alerta.jsx
import React from "react";

function Alerta({ mensagem, ehErro }) {
  const estilo = {
    padding: "10px",
    borderRadius: "5px",
    color: ehErro ? "red" : "green",
    border: `1px solid ${ehErro ? "red" : "green"}`,
    backgroundColor: ehErro ? "#ffe5e5" : "#e5ffe5",
    marginBottom: "10px"
  };

  return <div style={estilo}>{mensagem}</div>;
}

export default Alerta;
