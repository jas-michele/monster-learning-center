import axios from "axios";
import { API_URL } from "./config";



export async function getHomeData(token: string) {
    const response = await axios.get(`${API_URL}/home`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
    });

    return response.data;
}