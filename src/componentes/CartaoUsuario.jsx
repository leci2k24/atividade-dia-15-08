// CartaoUsuario.jsx
import React from "react";

function CartaoUsuario({ nome, email, cargo }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", borderRadius: "8px" }}>
      <p><strong>Nome:</strong> {nome}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Cargo:</strong> {cargo}</p>
    </div>
  );
}

export default CartaoUsuario;
