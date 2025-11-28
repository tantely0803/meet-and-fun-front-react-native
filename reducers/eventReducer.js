import { addEventItem } from '../utils/eventUtils'

const initialState = {
    eventItems : []
}

const eventReducer = (state = initialState, action) => {
    switch (action.type) {
        case "LOAD_EVENT":
            return {
                ...state,
                eventItems : action.events
            }

        case "CREATE_EVENT":
            return {
                    ...state,
                    eventItems : addEventItem(state.eventItems , action.event),
            }    

        default:
            return state;          
    }
} 

export default eventReducer;