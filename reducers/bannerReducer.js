const initialState = {
    bannerItems : []
}

const bannerReducer = (state = initialState, action) => {
    switch (action.type) {
        case "LOAD_BANNER":
            return {
                ...state,
                bannerItems : action.banner
            }
        
        default:
            return state;     
    }
} 

export default bannerReducer;