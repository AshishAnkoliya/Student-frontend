//Redux Store Holds the State

import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import appointmentReducer from "./reducers/appointmentReducer";


const rootReducer = combineReducers({
  appointment: appointmentReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));  //Redux Thunk middleware allows async dispatches

export default store;
