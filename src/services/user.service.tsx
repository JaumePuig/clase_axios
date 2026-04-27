import axios from "./axios.service.tsx";

export function registerService(userData: any) {
  return axios.post("/register", userData).then((response) => {
    console.log("register OK: ", response);
  });
}

export function loginService(userData: any) {
  return axios.post("/login", userData).then((response) => {
    if (!response.data.token) {
      console.log("no hay token");
      return null;
    }
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("email", response.data.usuario.email);
    return response.data.token;
  });
}

export async function userInfoService(){
    const email=localStorage.getItem("email")
    const payload={email}
    return await axios.post("users/info",payload )
}