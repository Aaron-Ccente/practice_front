import { API_BASE_URL, TOKEN } from "./prefix";
const token = TOKEN();

export class UserApi {
    
  // Funcion api - obtener todos los usuarios
  static async getAllUsers() {
    try {
      const response = await fetch(`${API_BASE_URL}/user`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error("Error en getAllUsers: " + error.message);
    }
  }

  // Funcion para obtener un usuario por id
  static async getUserById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${TOKEN}`,
        },
      });
      if (!response.ok) {
        throw new Error("Error HTTP ", response.status);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error("Error al obtener usuario ", error.message);
    }
  }

//   Funcion para editar un usuario
  static async editUser(id, dataInfo){
    try {
        const response = await fetch(`${API_BASE_URL}/user/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(dataInfo)
        })
        if(!response.ok){
            throw new Error("Error HTTP", response.status)
        }
        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error("Error en editUser", error.message)
    }
  }
}
