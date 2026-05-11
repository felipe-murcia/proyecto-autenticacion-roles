// src/domain/entities/User.ts

import type { Role } from "./Role";

export type Role = typeof Role[keyof typeof Role];

export interface UserProps {
  id: string;
  username: string;
  role: Role;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken?: string;
  refreshToken?: string;
}

export class User {
  id: string;
  username: string;
  role: Role;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken?: string;
  refreshToken?: string;

  constructor(props: UserProps) {
    this.id = props.id;
    this.username = props.username;
    this.role = props.role;
    this.email = props.email;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.gender = props.gender;
    this.image = props.image;
    this.accessToken = props.accessToken;
    this.refreshToken = props.refreshToken;
  }
}

// {
//     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJlbWlseXMiLCJlbWFpbCI6ImVtaWx5LmpvaG5zb25AeC5kdW1teWpzb24uY29tIiwiZmlyc3ROYW1lIjoiRW1pbHkiLCJsYXN0TmFtZSI6IkpvaG5zb24iLCJnZW5kZXIiOiJmZW1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL2VtaWx5cy8xMjgiLCJpYXQiOjE3NjQxMjQxMTEsImV4cCI6MTc2NDEyNTkxMX0.WOgnLlAHkN6CF2UfFcTVfEhhf9i1Nu9tBwJkxge4hSM",
//     "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJlbWlseXMiLCJlbWFpbCI6ImVtaWx5LmpvaG5zb25AeC5kdW1teWpzb24uY29tIiwiZmlyc3ROYW1lIjoiRW1pbHkiLCJsYXN0TmFtZSI6IkpvaG5zb24iLCJnZW5kZXIiOiJmZW1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL2VtaWx5cy8xMjgiLCJpYXQiOjE3NjQxMjQxMTEsImV4cCI6MTc2NjcxNjExMX0.b2OxlbBMmcQm86NWm6D5B3TWYDdCYuTn6YEiu0AiBNk",
//     "id": 1,
//     "username": "emilys",
//     "email": "emily.johnson@x.dummyjson.com",
//     "firstName": "Emily",
//     "lastName": "Johnson",
//     "gender": "female",
//     "image": "https://dummyjson.com/icon/emilys/128"
// }