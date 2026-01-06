import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import BookingList from "./pages/BookingList";
import CreateBooking from "./pages/CreateBooking";
import Header from "./components/Header/Header";

export const App = () => {
  const location = useLocation();
  const showHeader = location.pathname !== "/";
  return (
    <>
      {showHeader && <Header />}
      <Routes>
        <Route path="/list" element={<BookingList />} />
        <Route path="/create" element={<CreateBooking />} />
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};
