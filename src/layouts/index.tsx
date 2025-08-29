import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Header } from "../components/Header";

export function Layout() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-8 bg-gray-50 h-screen min-h-screen">
        <Outlet />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </main>
    </>
  );
}
