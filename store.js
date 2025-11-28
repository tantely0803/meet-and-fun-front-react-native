import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger'
import reducer from './reducers';
import thunk from "redux-thunk"

const middlewares = [logger , thunk];

export const store =  configureStore({
    reducer : reducer , 
    middleware : [...middlewares]
});


export default store;