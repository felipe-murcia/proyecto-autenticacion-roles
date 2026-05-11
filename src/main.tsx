
// src/main.tsx
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./presentation/contexts/AuthProvider";

import { PrimeReactProvider } from 'primereact/api';
 
import "primereact/resources/themes/lara-light-teal/theme.css";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css"
import "primeflex/primeflex.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <AuthProvider>
      <PrimeReactProvider>
        <App />
      </PrimeReactProvider>
    </AuthProvider>
);
