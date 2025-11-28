import axios from 'axios';
import { BASE_URL } from './types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import setAuthToken from '../utils/setAuthToken';
//import { setAlert } from './alert';

// Load User
export const loadMember = (navigation) => async (dispatch) => {
    try {
        try {
            const value = await AsyncStorage.getItem('token');

            console.log("TOKENttttt:", value);
            if (value !== null) {
                console.log("TOKEN:", value);
                await setAuthToken(value);
                const res = await axios.get(BASE_URL + '/api/auth/loadmember');
                dispatch({
                    type: "MEMBER_LOADED",
                    member: {
                        member: res.data,
                    }
                });
                await navigation.navigate('Main');
            }
        } catch (e) {
        }

    } catch (err) {
        console.log(err);
    }
};

// Login
export const login = (email, password, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const body = JSON.stringify({ email, password });

    await axios.get(BASE_URL + `/api/auth/login/${email}/${password}`,  config)
        .then(async token => {
            console.log("TOKEN: ", token);
            dispatch({
                type: "LOGIN",
                member: {
                    token: token.data.token,
                    member: token.data.member,
                }

            })
            await navigation.navigate('Main');
        })
        .catch( async (error) => {

            //dispatch(setAlert("Les informations d'identification sont invalides", 'danger'));
            await navigation.navigate('Login');
            console.log(error.response?.data);
        })
}


// Register Member
export const registerMember = ({ pseudo, email, password , type }, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const body = JSON.stringify({ pseudo, email, password, type });

    axios.post(BASE_URL + '/api/auth/registermember', body, config)
        .then(async token => {
            await dispatch({
                type: "REGISTER",
                member: {
                    token: token.data.token,
                    member: token.data.member,
                }
            });
            await navigation.navigate('RegisterInfo')
        })
        .catch(async  error => {
            //dispatch(setAlert("L'utilisateur existe déjà !", 'danger'));
            await navigation.navigate('Login');
            console.log(error);

        })
}

// Register Partener
export const registerPartener = ({ pseudo, email, password , type , firstname , lastName , societe , phoneNumber }, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    const body = JSON.stringify({ pseudo, email, password , type , firstname , lastName , societe , phoneNumber });

    console.log("BODY", body);

    axios.post(BASE_URL + '/api/auth/registerpartener', body, config)
        .then(async token => {
            await dispatch({
                type: "REGISTER",
                member: {
                    token: token.data.token,
                    member: token.data.member,
                }
            });
            await navigation.navigate('Main');
        })
        .catch(async  error => {
            //dispatch(setAlert("L'utilisateur existe déjà !", 'danger'));
            await navigation.navigate('Login');
            console.log(error);

        })
}

// Find User by email 
export const checkEmail = (email, navigation) => async (dispatch) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
    };

    try {

        await axios.get(
            BASE_URL + `/api/auth/checkEmail/${email}`,
            config
        ).then(async token => {

            console.log(token)
            if (token.data.success == true) {
                await navigation.navigate('CodeValidation', { email: email });
            }

            else {
               // dispatch(setAlert("Adresse email incorrecte", 'danger'));
            }
        })

    } catch (err) {
        const error = err.response.data.error;
    }
};

// get code 
export const checkCode = (email, code, navigation) => async (dispatch) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
    };

    try {
        await axios.get(
            BASE_URL + `/api/auth/checkCode/${email}/${code}`,
            config
        ).then(async token => {

           
            if (token.data.success == true) {
                await navigation.navigate('Reset', { email: email });
            }

            else {
                
               // dispatch(setAlert("Code de validation eronné", 'danger'));
            }

        })

    } catch (err) {
        const error = err.response.data.error;
    }
};

// update password
export const updatePassword = (email, password, navigation) => async (dispatch) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    try {
        await axios.get(
            BASE_URL + `/api/auth/updatePassword/${email}/${password}`,
            config
        ).then(async token => {

            if (token.status == 200) {
                //dispatch(setAlert("Votre mot de passe a été mise à jour ", 'info'));
                await navigation.navigate('Login');
            }

            else {
                console.log("set Alert");
            }
        })

    } catch (err) {
        const error = err.response.data.error;
    }
};

// Update Member
export const updateMember = ({ pseudo, email, password , type , firstname , age , sexe, bio , country , lastName , societe , phoneNumber }, navigation) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    const body = JSON.stringify({ pseudo, email, password , type , firstname , age , sexe , bio , country , lastName , societe , phoneNumber });

    axios.post(BASE_URL + '/api/auth/updateMember', body, config)
        .then(async token => {
            await dispatch({
                type: "UPDATE",
                member: {
                    member: token.data.member,
                }
            });
            await navigation.navigate('Main');
        })
        .catch(async  error => {

            console.log(error);

        })
}

///Logout
export const logout = (navigation) => async (dispatch) => {
    await dispatch({ type: "LOGOUT" });
    await navigation.navigate('Login');
};

// get members linking group member
export const fecthCollectionMembers = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/auth/getmemberhomepage',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_MEMBER",
                    members: {
                        members : data.data,
                    }
                });
            await navigation.navigate('Main');
        })
        .catch(error => {
            console.log(error);
        }
    )
}

// get parteners
export const fecthCollectionPartener = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/auth/getpartenerhomepage',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_PARTENER",
                    parteners: {
                        parteners : data.data,
                    }
                });
           
        })
        .catch(error => {
            console.log(error);
        }
    )
}

export const fecthCollectionMemberGroup = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    await setAuthToken( await AsyncStorage.getItem('token') );

    axios.get(BASE_URL + '/api/group/getmembergroup',  config )
        .then( async data => {        
                await  dispatch({
                    type: "LOAD_MEMBER_GROUP",
                    members: {
                        members : data.data,
                    }
                });
           
        })
        .catch(error => {
            console.log(error);
        }
    )
}


