import React, { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import axios from "axios";
import { Booking } from "../types";
import { API_CONFIG } from "../config/api";
import { API_ROUTES } from "../config/apiRoutes";

const BookingList = () => {
  const [bookingList, setBookingList] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookingsList = async () => {
    try {
      const response = await axios.get(
        `${API_CONFIG.BASE_URL}${API_ROUTES.FETCH_BOOKING_LIST}`
      );
      if (response?.data?.status) {
        const bookingData = [...response.data.data];

        bookingData.sort((a, b) => {
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        });

        setBookingList(bookingData);
      }
    } catch (error: any) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingsList();
  }, []);

  return (
    <div className="list-container">
      <header className="list-header">
        <h1>Your Bookings</h1>
        <p>Manage and view all upcoming reservations</p>
      </header>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Fetching your bookings...</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="booking-table">
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Valid From</th>
                <th>Guests</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookingList.map((booking, idx) => (
                <tr key={booking.id}>
                  <td>{idx + 1}</td>
                  <td className="email-cell">{booking.email}</td>
                  <td>{`${booking.first_name} ${booking.last_name || ""}`}</td>
                  <td>{new Date(booking.booking_start).toDateString()}</td>
                  <td>{booking.guest_count}</td>
                  <td>
                    <span
                      className={`status-badge ${(new Date(
                        booking.booking_start
                      ) <= new Date()
                        ? "Expired"
                        : "Active"
                      ).toLowerCase()}`}
                    >
                      {new Date(booking.booking_start) <= new Date()
                        ? "Expired"
                        : "Active"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookingList;
