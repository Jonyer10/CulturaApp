import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../hooks/useApp";
import { actionTypes } from "../context/types";

export default function Dashboard() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();

  useEffect(() => {
    // Verificar si el usuario está autenticado
    if (!state.isAuthenticated) {
      const storedUser = localStorage.getItem("culturaapp_user");
      if (storedUser) {
        dispatch({
          type: actionTypes.LOGIN_SUCCESS,
          payload: JSON.parse(storedUser),
        });
      } else {
        navigate("/login");
      }
    }
  }, [state.isAuthenticated, navigate, dispatch]);

  const handleLogout = () => {
    localStorage.removeItem("culturaapp_user");
    dispatch({ type: actionTypes.LOGOUT });
    navigate("/login");
  };

  if (!state.isAuthenticated) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* Header/Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            <i className="bi bi-calendar-event me-2"></i>
            CulturaApp
          </a>

          <div className="navbar-nav ms-auto">
            <div className="dropdown">
              <button
                className="btn btn-outline-light dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-person-circle me-2"></i>
                {state.user?.name || "Usuario"}
              </button>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Cerrar Sesión
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido Principal */}
      <div className="container py-5">
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="h2 fw-bold">Panel de Usuario</h1>
              <span className="badge bg-success fs-6">
                Bienvenido, {state.user?.name}
              </span>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Tarjetas de Estadísticas */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <div className="text-primary mb-3">
                  <i
                    className="bi bi-calendar-check"
                    style={{ fontSize: "2.5rem" }}
                  ></i>
                </div>
                <h3 className="h4 fw-bold">
                  {state.reservations?.length || 0}
                </h3>
                <p className="text-muted mb-0">Reservas Activas</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <div className="text-success mb-3">
                  <i
                    className="bi bi-star-fill"
                    style={{ fontSize: "2.5rem" }}
                  ></i>
                </div>
                <h3 className="h4 fw-bold">{state.events?.length || 0}</h3>
                <p className="text-muted mb-0">Eventos Disponibles</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <div className="text-warning mb-3">
                  <i
                    className="bi bi-heart-fill"
                    style={{ fontSize: "2.5rem" }}
                  ></i>
                </div>
                <h3 className="h4 fw-bold">
                  {state.user?.preferences?.length || 0}
                </h3>
                <p className="text-muted mb-0">Preferencias</p>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones Rápidas */}
        <div className="row mt-5">
          <div className="col-12">
            <h3 className="h4 fw-bold mb-4">Acciones Rápidas</h3>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <div className="text-primary mb-3">
                  <i
                    className="bi bi-plus-circle"
                    style={{ fontSize: "2rem" }}
                  ></i>
                </div>
                <h5 className="card-title">Nueva Reserva</h5>
                <p className="card-text text-muted">
                  Reserva entradas para eventos culturales
                </p>
                <button className="btn btn-primary btn-sm">
                  Explorar Eventos
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <div className="text-info mb-3">
                  <i className="bi bi-list-ul" style={{ fontSize: "2rem" }}></i>
                </div>
                <h5 className="card-title">Mis Reservas</h5>
                <p className="card-text text-muted">
                  Consulta y gestiona tus reservas
                </p>
                <button className="btn btn-outline-info btn-sm">
                  Ver Reservas
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <div className="text-success mb-3">
                  <i
                    className="bi bi-calendar-range"
                    style={{ fontSize: "2rem" }}
                  ></i>
                </div>
                <h5 className="card-title">Eventos Próximos</h5>
                <p className="card-text text-muted">
                  Eventos que te pueden interesar
                </p>
                <button className="btn btn-outline-success btn-sm">
                  Ver Calendario
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <div className="text-warning mb-3">
                  <i className="bi bi-gear" style={{ fontSize: "2rem" }}></i>
                </div>
                <h5 className="card-title">Configuración</h5>
                <p className="card-text text-muted">Ajusta tus preferencias</p>
                <button className="btn btn-outline-warning btn-sm">
                  Configurar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
