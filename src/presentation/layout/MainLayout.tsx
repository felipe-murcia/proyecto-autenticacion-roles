// src/presentation/pages/Login.tsx

import { Card } from "primereact/card";
//import { Avatar } from "primereact/avatar";
//import TabMenus from "../../components/TabMenus";
//import { useAuth } from "../../hooks/useAuth";
import { Outlet } from 'react-router-dom';
import { useAuth } from "../hooks/useAuth";
import TabMenus from "../components/TabMenus";
import { Suspense } from "react";

export default function MainLayout() {
  const { user } = useAuth();

  return (
    <div className=" ">    
        <TabMenus />
        <Suspense fallback={<div>Cargando contenido del main...</div>}>
            <Outlet />
        </Suspense>        
    </div>
  );
}
