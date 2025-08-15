// App.jsx
import React from "react";

// Exercício 1 - Saudacao
function Saudacao({ nome }) {
  return <h1>Olá, {nome}!</h1>;
}

// Exercício 2 - CartaoUsuario
function CartaoUsuario({ nome, email, cargo }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", borderRadius: "8px" }}>
      <p><strong>Nome:</strong> {nome}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Cargo:</strong> {cargo}</p>
    </div>
  );
}

// Exercício 3 - ListaDeTarefas
function ListaDeTarefas({ tarefas }) {
  return (
    <ul>
      {tarefas.map((tarefa, index) => (
        <li key={index}>{tarefa}</li>
      ))}
    </ul>
  );
}

// Exercício 4 - Alerta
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

// Exercício 5 - Perfil (com props default)
function Perfil({ nome = "Visitante Anônimo", idade = 0 }) {
  return (
    <p>
      Nome: {nome} | Idade: {idade}
    </p>
  );
}

function App() {
  const tarefasHoje = [
    "Estudar React",
    "Fazer exercícios de programação",
    "Ler um capítulo de livro",
    "Fazer caminhada"
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* Exercício 1 */}
      <h2>Exercício 1 - Saudação</h2>
      <Saudacao nome="Leo Hablitzel" />

      {/* Exercício 2 */}
      <h2>Exercício 2 - Cartão de Usuário</h2>
      <CartaoUsuario nome="Ana Souza" email="ana.souza@example.com" cargo="Desenvolvedora Front-end" />
      <CartaoUsuario nome="Carlos Pereira" email="carlos.pereira@example.com" cargo="Analista de Sistemas" />

      {/* Exercício 3 */}
      <h2>Exercício 3 - Lista de Tarefas</h2>
      <ListaDeTarefas tarefas={tarefasHoje} />

      {/* Exercício 4 */}
      <h2>Exercício 4 - Alerta Condicional</h2>
      <Alerta mensagem="Operação concluída com sucesso!" ehErro={false} />
      <Alerta mensagem="Ocorreu um erro ao salvar os dados." ehErro={true} />

      {/* Exercício 5 */}
      <h2>Exercício 5 - Perfil com Props Padrão</h2>
      <Perfil nome="Lucas Almeida" idade={25} />
      <Perfil />
    </div>
  );
}

export default App;
