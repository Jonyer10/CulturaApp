import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../hooks/useApp";
import { actionTypes } from "../context/types";
import { User } from "../domain/entities/User";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { state, dispatch } = useApp();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpiar error específico al escribir
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!User.validateEmail(formData.email)) {
      newErrors.email = "Formato de email inválido";
    }

    if (!formData.password.trim()) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    dispatch({ type: actionTypes.SET_LOADING, payload: true });

    try {
      // Simulación de autenticación con localStorage
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Crear usuario simulado
      const user = new User(1, formData.email, "Usuario Demo", "123456789");

      // Guardar en localStorage
      localStorage.setItem("culturaapp_user", JSON.stringify(user));

      dispatch({ type: actionTypes.LOGIN_SUCCESS, payload: user });
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: "Error al iniciar sesión",
      });
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Lado izquierdo - Imagen/Branding */}
        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-primary bg-gradient">
          <div className="text-center text-white">
            <h1 className="display-4 fw-bold mb-4">CulturaApp</h1>
            <p className="lead">Tu puerta de entrada a la cultura local</p>
            <div className="mt-4">
              <i
                className="bi bi-calendar-event"
                style={{ fontSize: "4rem" }}
              ></i>
            </div>
          </div>
        </div>

        {/* Lado derecho - Formulario */}
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <div className="w-100" style={{ maxWidth: "400px" }}>
            <div className="text-center mb-5">
              <h2 className="fw-bold">Iniciar Sesión</h2>
              <p className="text-muted">
                Accede a tu cuenta para reservar eventos
              </p>
            </div>

            {state.error && (
              <div className="alert alert-danger" role="alert">
                {state.error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  Contraseña
                </label>
                <input
                  type="password"
                  className={`form-control ${
                    errors.password ? "is-invalid" : ""
                  }`}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
                {errors.password && (
                  <div className="invalid-feedback">{errors.password}</div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2"
                disabled={state.loading}
              >
                {state.loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Iniciando sesión...
                  </>
                ) : (
                  "Iniciar Sesión"
                )}
              </button>
            </form>

            <div className="text-center mt-4">
              <p className="text-muted small">
                Demo: usa cualquier email válido y contraseña de 6+ caracteres
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
