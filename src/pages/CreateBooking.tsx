import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_CONFIG } from "../config/api";
import { API_ROUTES } from "../config/apiRoutes";

interface FormErrors {
  email?: string;
  startDate?: string;
  endDate?: string;
  general?: string;
  firstName?: string;
}

const CreateBooking = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    startDate: "",
    endDate: "",
    guestCount: 1,
  });
  const [showToast, setShowToast] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);

    if (end <= start) {
      newErrors.endDate = "End date must be after the start date.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.firstName || formData.firstName.length <= 3) {
      newErrors.firstName = "Name must be atleast of 3 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      email: formData.email,
      first_name: formData.firstName,
      last_name: formData.lastName,
      booking_start: new Date(formData.startDate).toISOString(),
      booking_end: new Date(formData.endDate).toISOString(),
      guest_count: formData.guestCount,
    };
    setIsSubmitting(true);
    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}${API_ROUTES.CREATE_BOOKING}`,
        payload
      );

      if (response.data.status) {
        setShowToast({ type: "success", msg: "Booking created successfully!" });
        setTimeout(() => navigate("/list"), 2000);
      } else {
        setShowToast({ type: "error", msg: response.data.message });
      }
    } catch (err) {
      setShowToast({
        type: "error",
        msg: "Failed to create booking. Try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      {showToast && (
        <div className={`toast ${showToast.type}`}>{showToast.msg}</div>
      )}

      <div className="form-card">
        <header className="form-header">
          <h2>New Reservation</h2>
          <p>Fill in your details to secure your booking.</p>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>
              Email Address <span>*</span>
            </label>
            <input
              className={errors.email ? "input-error" : ""}
              type="email"
              placeholder="abc@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>
                First Name <span>*</span>
              </label>
              <input
                type="text"
                placeholder="First"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                required
              />
              {errors.firstName && (
                <span className="error-text">{errors.firstName}</span>
              )}
            </div>
            <div className="input-group">
              <label>Last Name</label>
              <input
                type="text"
                placeholder="Last"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
              />
            </div>
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>
                Booking Start <span>*</span>
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                required
              />
            </div>
            <div className="input-group">
              <label>
                Booking End <span>*</span>
              </label>
              <input
                className={errors.endDate ? "input-error" : ""}
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                required
              />
              {errors.endDate && (
                <span className="error-text">{errors.endDate}</span>
              )}
            </div>
          </div>

          <div className="input-group">
            <label>
              Guest Count <span>*</span>
            </label>
            <input
              type="number"
              min="1"
              value={formData.guestCount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  guestCount: parseInt(e.target.value),
                })
              }
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="btn-loader"></span>
            ) : (
              "Confirm Booking"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBooking;
