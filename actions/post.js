import axios from 'axios';
import { BASE_URL } from './types';
import setAuthToken from '../utils/setAuthToken';

export const createPost = ({ text , type  }, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    const body = JSON.stringify({ text ,  type });

    console.log("BODY", body);

    axios.post(BASE_URL + '/api/post/createpost', body, config)
        .then(async token => {
            await dispatch({
                type: "CREATE_POST",
                post: {
                    post: token.data.post,
                }
            });
            await navigation.navigate('Main');
        })
        .catch(async  error => {
            //dispatch(setAlert("L'utilisateur existe déjà !", 'danger'));
            console.log(error);

        })
}

// get post members
export const fecthCollectionPostMembre = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/auth/getposthomepage',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_POST_MEMBER",
                    posts: {
                        posts : data.data,
                    }
                });
            await navigation.navigate('Main');
        })
        .catch(error => {
            console.log(error);
        }
    )
}