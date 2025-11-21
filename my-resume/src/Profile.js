import React from "react";

function Profile() {
  return (
    <div style={{ display: "flex", marginBottom: "20px", alignItems: "center" }}>
      <img
        src="https://via.placeholder.com/120"
        alt="My photo"
        style={{ borderRadius: "50%", marginRight: "20px" }}
      />
      <div>
        <h2>Имя Фамилия</h2>
        <p>Начинающий Frontend-разработчик</p>
      </div>
    </div>
  );
}

export default Profile;
