import axios from "axios";
// cria uma isntance Axios com a URL base do Web Service a ser acessado pelo app
export const inAxios = axios.create({
  baseURL: "https://api-controle-pessoal-de-livros.onrender.com/",
});
