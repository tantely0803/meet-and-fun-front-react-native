import axios from 'axios';
import { BASE_URL } from './types';
import setAuthToken from '../utils/setAuthToken';

export const createGroup = ({ text , type  }, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    const body = JSON.stringify({ text ,  type });

    console.log("BODY", body);

    axios.post(BASE_URL + '/api/group/creategroup', body, config)
        .then(async token => {
            await dispatch({
                type: "CREATE_GROUP",
                group: {
                    group: token.data.group,
                }
            });
            
        })
        .catch(async  error => {
            //dispatch(setAlert("L'utilisateur existe déjà !", 'danger'));
            console.log(error);

        })
}

// get group
export const fecthCollectionGroup = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/group/getgroup',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_GROUP",
                    groups: {
                        groups : data.data,
                    }
                });
           
        })
        .catch(error => {
            console.log(error);
        }
    )
}

// get group members
export const fecthCollectionGroupMembre = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/group/getgroupbymember',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_GROUP_MEMBER",
                    groups: {
                        groups : data.data,
                    }
                });
           
        })
        .catch(error => {
            console.log(error);
        }
    )
}