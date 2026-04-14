import axios from "axios";

export const FETCH_APPOINTMENTS_REQUEST = "FETCH_APPOINTMENTS_REQUEST";
export const FETCH_APPOINTMENTS_SUCCESS = "FETCH_APPOINTMENTS_SUCCESS";
export const FETCH_APPOINTMENTS_FAILURE = "FETCH_APPOINTMENTS_FAILURE";

// New action types for updating an appointment’s status
export const UPDATE_APPOINTMENT_REQUEST = "UPDATE_APPOINTMENT_REQUEST";
export const UPDATE_APPOINTMENT_SUCCESS = "UPDATE_APPOINTMENT_SUCCESS";
export const UPDATE_APPOINTMENT_FAILURE = "UPDATE_APPOINTMENT_FAILURE";

// Dispatches appropriate Redux action (REQUEST, SUCCESS, FAILURE)

export const fetchAppointments = () => async (dispatch) => {
  dispatch({ type: FETCH_APPOINTMENTS_REQUEST }); //sets loading = true

  try {
    const res = await axios.get("https://student-backend-omega.vercel.app/api/appointments"); // your backend URL Sends GET request via Axios

    dispatch({ type: FETCH_APPOINTMENTS_SUCCESS, payload: res.data });  //On success, send fetched data (res.data) to Redux store.
  } catch (error) {

    dispatch({ type: FETCH_APPOINTMENTS_FAILURE, payload: error.message }); //If API fails (e.g., 500 error), update Redux with error.
  }
};

// New action to update an appointment’s status
export const updateAppointmentStatus = (id, newStatus) => async (dispatch) => {
  dispatch({ type: UPDATE_APPOINTMENT_REQUEST });
  try {
    const res = await axios.put(`https://student-backend-omega.vercel.app/api/appointments/${id}`, { status: newStatus });
    // On success, the backend returns the updated appointment object.
    dispatch({ type: UPDATE_APPOINTMENT_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: UPDATE_APPOINTMENT_FAILURE, payload: error.message });
  }
};