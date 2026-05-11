
import { HttpClient } from "../../http/HttpClient ";

// src/infrastructure/api/auth/AuthApi.ts

export const AuthApi = {
  login: async (usuario: string, password: string) => {
    // Simulación de API real

    const response = await HttpClient.post('/auth/login', {
      username: usuario,
      password: password,
        expiresInMins: 30, // optional, defaults to 60
    })
    .then(res => res.data)
    .catch(console.error);

    console.log("AuthApi login response:", response);
    return response;
  },
getUser: async (accessToken: string ) => {

    const response = await HttpClient.get('/user/me', {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        },
    })
    .then(res => res.data)
    .catch(console.error);

    console.log("AuthApi getUser response:", response);
    return response;
  },
};

