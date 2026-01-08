export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const TOKEN = () =>{
    localStorage.setItem("userData", JSON.stringify({name: "Aaron", token: "jspsdasasdasdasd"}));
    const data = localStorage.getItem("userData");
    console.log(data)
    return data
}

console.log("api base url",API_BASE_URL);