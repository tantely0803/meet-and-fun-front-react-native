
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
    member: {
        _id: null,
        photoid : null,
        videoid : null,
        type : null,
        pseudo : null,
        email : null,
        firstname : null,
        lastName : null,
        phoneNumber : null ,
        age : null,
        sexe : null,
        societe : null,
        bio : null,
        country : null,
        langue : null,
        number_seen : null,
    },
    members : [],
    parteners : [],
    membersGroup : [],
}

const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case "LOGIN":
        case "REGISTER":
            AsyncStorage.setItem('token', action.member.token);
            return {
                ...state,
                member: {
                    pseudo: action.member.member.pseudo,
                    email: action.member.member.email,
                    firstname: action.member.member.firstname,
                    lastName: action.member.member.lastName,
                    phoneNumber: action.member.member.phoneNumber,
                    age: action.member.member.age,
                    sexe: action.member.member.sexe,
                    societe: action.member.member.societe,
                    bio: action.member.member.bio,
                    country: action.member.member.country,
                    langue: action.member.member.langue,
                    number_seen: action.member.member.number_seen,
                    _id: action.user.user._id,
                }
            };

        case "UPDATE":     
        case "MEMBER_LOADED":
                return {
                    ...state,
                    member :{
                        pseudo: action.member.member.pseudo,
                        email: action.member.member.email,
                        firstname: action.member.member.firstname,
                        lastName: action.member.member.lastName,
                        phoneNumber: action.member.member.phoneNumber,
                        age: action.member.member.age,
                        sexe: action.member.member.sexe,
                        societe: action.member.member.societe,
                        bio: action.member.member.bio,
                        country: action.member.member.country,
                        langue: action.member.member.langue,
                        number_seen: action.member.member.number_seen,
                        _id: action.user.user._id,
                    }
                   
                };    

        case "LOGOUT":
            AsyncStorage.setItem('token', "");
            return {
                member: {
                    pseudo: null,
                    email: null,
                    firstname: null,
                    lastName: null,
                    phoneNumber: null,
                    age: null,
                    sexe: null,
                    societe: null,
                    bio: null,
                    country: null,
                    langue: null,
                    number_seen: null,
                    _id: null,
                }
            }

        case "LOAD_MEMBER":    
            return {
                ...state,
                members : action.members.members
            }

        case "LOAD_PARTENER":    
            return {
                ...state,
                parteners : action.parteners.parteners
            }    

        case "LOAD_MEMBER_GROUP":    
            return {
                ...state,
                membersGroup : action.parteners.members
            }        
        
        default:
            return state;
    }
   
}

export default authReducer;