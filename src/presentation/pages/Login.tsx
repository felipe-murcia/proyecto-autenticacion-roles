// src/presentation/pages/Login.tsx
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Card } from "primereact/card";

export default function Login() {
  const { login, user } = useAuth();
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(username, password);
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
    } finally {
      setLoading(false);
    }
  };

  if (user?.id) return <Navigate to="/" replace />;

  return (
    <div className="flex align-items-center justify-content-center min-h-screen">
      <Card title="Iniciar Sesión" className="w-full md:w-4 lg:w-4 t" >
        <form onSubmit={handleLogin}  className="card flex flex-wrap gap-3 p-fluid">
            <div className="flex-auto">
            <label htmlFor="username" className="flex pb-2">Usuario</label>
            <InputText
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu usuario"
              required
              autoFocus
            />
          </div>

          <div className="flex-auto pt-2">
            <label htmlFor="password" className="flex pb-2">Contraseña</label>
            <Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              toggleMask
              feedback={false}
              required
            />
          </div>

          <Button
            type="submit"
            label="Iniciar Sesión"
            icon="pi pi-sign-in"
            loading={loading}
            className="w-full --surface-ground "
          />
        </form>
      </Card>
    </div>
  );
}
