import axios from 'axios';
import { BASE_URL } from './types';
import setAuthToken from '../utils/setAuthToken';

// get post members
export const fecthNotificationMembre = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/notification/getnotification',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_NOTIFICATION",
                    notifications: {
                        notifications : data.data,
                    }
                });
        })
        .catch(error => {
            console.log(error);
        }
    )
}


export const updateNotification = () => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.post(BASE_URL + '/api/notification/updatenotification', config)
        .then(async token => {
            await dispatch({
                type: "UPDATE_NOTIFICATION",
                notification: {
                    notification: token.data,
                }
            });
        })
        .catch(async  error => {
            console.log(error);
        })
}