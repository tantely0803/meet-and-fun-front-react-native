import axios from 'axios';
import { BASE_URL } from './types';
import setAuthToken from '../utils/setAuthToken';

// get members linking group member
export const fecthCollectionEvent = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/auth/getevent',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_EVENT",
                    events: {
                        parteners : data.data,
                    }
                });
            await navigation.navigate('Main');
        })
        .catch(error => {
            console.log(error);
        }
    )
}

export const createEvent = ({ label , type , longitude , latitude }, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    const body = JSON.stringify({ label , type , longitude , latitude });

    console.log("BODY", body);

    axios.post(BASE_URL + '/api/event/createevent', body, config)
        .then(async token => {
            await dispatch({
                type: "CREATE_EVENT",
                group: {
                    group: token.data.group,
                }
            });
            
        })
        .catch(async  error => {
            console.log(error);
        })
}