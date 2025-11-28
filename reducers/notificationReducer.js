import { updateNotificationItem } from '../utils/notificationUtils'

const initialState = {
    notificationItems : []
}

const notifactionReducer = (state = initialState, action) => {
    switch (action.type) {
        case "LOAD_NOTIFICATION":
            return {
                ...state,
                notificationItems : action.notifications
            }

        case "UPDATE_NOTIFICATION":
            return {
                ...state,
                eventItems : updateNotificationItem(state.notificationItems , action.notification)
            }     
            
        default:
            return state;          
    }
} 

export default notifactionReducer;