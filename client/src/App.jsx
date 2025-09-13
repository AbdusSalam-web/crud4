import { createBrowserRouter } from "react-router";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Home";
import Update from "./pages/Update";
import { RouterProvider } from "react-router-dom";
import Add from "./pages/Add";

const App = () => {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "add",
          element: <Add />,
        },
        {
          path: "update/:id",
          element: <Update />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
};

export default App;
