import {
  FETCH_APPOINTMENTS_REQUEST,
  FETCH_APPOINTMENTS_SUCCESS,
  FETCH_APPOINTMENTS_FAILURE,
  UPDATE_APPOINTMENT_REQUEST,
  UPDATE_APPOINTMENT_SUCCESS,
  UPDATE_APPOINTMENT_FAILURE,
} from "../actions/appointmentActions";

const initialState = {
  loading: false,
  data: [],
  error: null,
};

const appointmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_APPOINTMENTS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_APPOINTMENTS_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case FETCH_APPOINTMENTS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case UPDATE_APPOINTMENT_REQUEST:
      return { ...state, loading: true };

    case UPDATE_APPOINTMENT_SUCCESS:
      // Update the specific appointment in the list by matching on _id.
      return {
        ...state,
        loading: false,
        data: state.data.map((appointment) =>
          appointment._id === action.payload._id ? action.payload : appointment
        ),
      };

    case UPDATE_APPOINTMENT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default appointmentReducer;
