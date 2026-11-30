
import axios from "axios";

const api = axios.create({
    baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token && config.url !== "/api/health") {
        config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
});

export async function apiRequest(
    endpoint: string,
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" = "GET",
    body?: unknown
) {
    const response = await api.request({
        url: endpoint,
        method,
        data: body,
    });

    return response.data;
}
