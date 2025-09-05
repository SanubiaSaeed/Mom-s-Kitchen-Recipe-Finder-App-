import { ToastContainer } from "react-toastify";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Root from "./Components/root";
import Home from "./pages/Home";
import Recipe from "./pages/Recipe";
import Aboutus from "./Components/aboutus";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        { path: "/:mealid", element: <Recipe /> },
        {
          path: "/aboutus",
          element: <Aboutus/>,
        },
      ],
    },
    
  ]);

  return (
    <>
      <ToastContainer autoClose={2000} />
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
