// src/presentation/pages/Login.tsx

import { Card } from "primereact/card";
import { Avatar } from "primereact/avatar";
import { useAuth } from "../../hooks/useAuth";


export default function Home() {
  const { user } = useAuth();

  return (
    <div>

        <div className="flex gap-3 mb-4 justify-content-center p-4">
            <Card className="w-full md:w-6">
            <div className="flex align-items-center gap-6">                

                <div className="flex flex-column align-items-center gap-2">
                    <Avatar image={user?.image} size="xlarge" shape="circle" />
                    <span className="font-bold text-xl">{user?.username}</span> 
                </div>
                <div className="flex flex-column gap-2">
                    <div className="text-600">
                        <i className="pi pi-id-card mr-2"></i>
                        <span>ID: {user?.id}</span>
                    </div>
                    <div className="text-600">
                        <i className="pi pi-user mr-2"></i>
                        <span>Full Name: {user?.firstName} {user?.lastName}</span>
                    </div>
                     <div className="text-600">
                        <i className="pi pi-address-book mr-2"></i>
                        <span>Gender: {user?.gender}</span>
                    </div>
                     <div className="text-600">
                        <i className="pi pi-shield mr-2"></i>
                        <span>Role: {user?.role}</span>
                    </div>
                    <div className="text-600">
                        <i className="pi pi-envelope mr-2"></i>
                        <span>Email: {user?.email}</span>
                    </div>
                </div>
            </div>
            </Card>
        </div>
        
    </div>
  );
}
