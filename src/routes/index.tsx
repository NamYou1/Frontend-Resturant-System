import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/RootLayout";

const routers = createBrowserRouter([
    { path: "/", 
    element: <RootLayout />,},
])


export default routers;