import axios from "axios"

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "4005d6852402453b85eaa1b3e9087743", // Put your actual RAWG API key here
  },
})
