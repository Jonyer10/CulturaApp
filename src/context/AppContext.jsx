import React, { createContext, useReducer } from "react";
import { actionTypes } from "./types";

// Estados iniciales
const initialState = {
  user: null,
  isAuthenticated: false,
  events: [],
  reservations: [],
  loading: false,
  error: null,
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload };

    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case actionTypes.CLEAR_ERROR:
      return { ...state, error: null };

    case actionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case actionTypes.LOGOUT:
      return {
        ...initialState,
        events: state.events, // Mantener eventos cargados
      };

    case actionTypes.SET_EVENTS:
      return { ...state, events: action.payload };

    case actionTypes.SET_RESERVATIONS:
      return { ...state, reservations: action.payload };

    case actionTypes.ADD_RESERVATION:
      return {
        ...state,
        reservations: [...state.reservations, action.payload],
      };

    case actionTypes.UPDATE_RESERVATION:
      return {
        ...state,
        reservations: state.reservations.map((reservation) =>
          reservation.id === action.payload.id ? action.payload : reservation
        ),
      };

    case actionTypes.CANCEL_RESERVATION:
      return {
        ...state,
        reservations: state.reservations.map((reservation) =>
          reservation.id === action.payload
            ? { ...reservation, status: "cancelled" }
            : reservation
        ),
      };

    default:
      return state;
  }
};

// Contexto
const AppContext = createContext();

// Provider
export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook personalizado
export { AppContext };
