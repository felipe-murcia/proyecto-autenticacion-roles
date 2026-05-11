import React from "react";//import { Provider } from "@/src/components/ui/provider"
import { RouterProvider } from "react-router-dom";
import { router } from "./presentation/routes/index";

export const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;