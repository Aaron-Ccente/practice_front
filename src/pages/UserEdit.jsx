import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useAppNavigation } from "../hooks/Navigate";
import { UserApi } from "../api/User";

export default function UserEdit() {
  const { navigateBack} = useAppNavigation();
  const { id } = useParams();
  const location = useLocation();
  const dataUser = location.state;
  const [user, setUser] = useState(dataUser);
  const [error, setError] = useState({success: false, message: ''})

  // Funcion para cambios en entradas de los inputs
  const handleChange = (event) =>{
    const {name, value} = event.target;
    setUser((prev)=>({
      ...prev, [name]: value
    }))
  }
  // funcion de envio del formulario
  const handleSubmit = (e) =>{
    e.preventDefault();
    // consumo de api
    const editDataFunction = async () =>{
      const response  = await UserApi.editUser(id, user);
      if(!response.success){
        setError(response)
      }
      console.log("Usuario actualizado correctamente")
      navigateBack();
    }
    editDataFunction();
  }

  console.log(error)

  return (
    <div className="w-full min-h-screen grid place-items-center">
      <form onSubmit={handleSubmit} className="w-fit bg-blue-800 px-4 py-6 rounded-lg text-white">
        <p>UserEdit: {id}</p>
        <label className="flex gap-1 items-center">
          <span>Nombre del usuario: </span>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          />
        </label>
        <div className="w-full flex justify-center gap-6 mt-6 text-primary">
          <button onClick={navigateBack} className="bg-red-500 px-2 py-1 rounded hover:scale-105">Cancelar</button>
          <button className="bg-green-300 px-2 py-1 rounded hover:scale-105">Guardar</button>
        </div>
      </form>
    </div>
  );
}
