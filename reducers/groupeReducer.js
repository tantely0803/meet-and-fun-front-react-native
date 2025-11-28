import { addGroupItem } from '../utils/groupUtils'

const initialState = {
    groupItems : [],
    groupsMember : []
}

const groupReducer = (state = initialState, action) => {
    switch (action.type) {
        case "CREATE_GROUP":
            return {
                ...state,
                groupItems : addGroupItem(state.groupItems , action.group),
                groupsMember : addGroupItem(state.groupItems , action.group)
            }

        case "LOAD_GROUP":
            return {
                    ...state,
                    groupItems : action.groups
                }    

        case "LOAD_GROUP_MEMBER":
            return {  
                    ...state,
                    groupsMember : action.groups
            }    

        default:
            return state;         
    }
 } 

export default groupReducer;