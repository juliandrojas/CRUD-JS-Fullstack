import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  // Estado para almacenar lista de usuarios
  const [users, setUsers] = useState([]);

  // Estados para editar el usuario (null porque no se está editando un usuario)
  const [editingUser, setEditingUser] = useState(null);
  // Datos a editar para el usuario
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  // Función para pedir los usuarios a la API de Express
  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Error al obtener usuarios: ", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 1. Abrir modal con los datos del usuario
  const handleEditClick = (user) => {
    setEditingUser(user);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  // 2. Cerrar el modal cancelando la edición
  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditName("");
    setEditEmail("");
  };

  // 3. Guardar cambios en el Backend y cerrar el modal
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/users/${editingUser.id}`, {
        name: editName,
        email: editEmail,
      });

      handleCancelEdit(); // Cerramos el modal limpiando estados
      alert("Los datos del usuario han sido actualizados satisfactoriamente");
      fetchUsers(); // Recargamos la lista actualizada
    } catch (error) {
      console.error("Error al actualizar usuario: ", error);
    }
  };

  return (
    <div>
      <h1 className="text-center my-4">Lista de usuarios</h1>
      <div className="container">
        <table className="table text-center align-middle">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Email</th>
              <th scope="col">Creado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-warning"
                    onClick={() => handleEditClick(user)}
                  >
                    Editar Usuario
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL DE EDICIÓN (Se coloca FUERA de la tabla) */}
      {editingUser && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }} // Fondo oscuro transparente
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Editar Usuario</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCancelEdit}
                ></button>
              </div>

              <form onSubmit={handleUpdateUser}>
                <div className="modal-body">
                  <div className="mb-3 text-start">
                    <label className="form-label">Nombre</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3 text-start">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCancelEdit}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Guardar Cambios
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
