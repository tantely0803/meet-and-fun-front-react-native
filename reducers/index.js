import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';


import authReducer from './authReducer';
import postReducer from './postReducer';
import bannerReducer from './bannerReducer';
import eventReducer from './bannerReducer';
import notificationReducer from './notificationReducer';
import groupeReducer from './groupeReducer';

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['auth','banner']
}

const rootReducer = combineReducers({
    auth : authReducer,
    banner : bannerReducer,
    post : postReducer,
    event : eventReducer,
    notification : notificationReducer,
    groupe : groupeReducer,
})

export default persistReducer(persistConfig, rootReducer);