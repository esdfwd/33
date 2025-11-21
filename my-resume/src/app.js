import React from "react";
import Profile from "./components/Profile";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Моё резюме</h1>
      <Profile />

      <h2>Обо мне</h2>
      <p>Я начинающий разработчик и учусь React.</p>

      <h2>Навыки</h2>
      <ul>
        <li>HTML / CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>
    </div>
  );
}

export default App;
