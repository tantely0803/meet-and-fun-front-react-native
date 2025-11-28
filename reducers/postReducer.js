import { addPostItem } from '../utils/postUtils'

const initialState = {
    postItems : []
}

const postReducer = (state = initialState, action) => {
    switch (action.type) {
        case "CREATE_POST":
            return {
                ...state,
                postItems : addPostItem(state.postItems , action.payload)
            }

        case "LOAD_POST_MEMBER":
            return {
                    ...state,
                    postItems : action.posts
            }    

        default:
            return state;         
    }
 } 

export default postReducer;