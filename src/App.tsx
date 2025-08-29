import { ReactElement } from "react";
import { Route, Routes } from "react-router-dom";

import 'react-toastify/dist/ReactToastify.css';
import './global.css';

import { NoMatch } from "./components/NoMatch";
import { Layout } from "./layouts";
import { makeServer } from "./mock/makeServer";
import { EventsList } from "./pages/EventsList";
import { LoginScreen } from "./pages/Login";

if (process.env.NODE_ENV !== "production") {
  makeServer();
}

export function App(): ReactElement {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LoginScreen />} />
        <Route path="/eventos" element={<EventsList />} />
        <Route path="*" element={<NoMatch />} />
      </Route>
    </Routes>
  );
}
