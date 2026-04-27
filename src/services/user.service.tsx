import axios from "./axios.service.tsx";

export function registerService(userData: any) {
  return axios.post("/register", userData).then((response) => {
    console.log("register OK: ", response);
  });
}

export function loginService(userData: any) {
  console.log("loginService: ", userData);
  return axios.post("/login", userData).then((response) => {
    if (!response.data.token) {
      console.log("no hay token");
    } else {
      localStorage.setItem("token", response.data.token);
    }
    console.log(response.data.token);
  });
}
