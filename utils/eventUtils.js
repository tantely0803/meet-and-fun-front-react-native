export const addEventItem = ( eventItems , eventItemToAdd ) => {
    return [ ...eventItems , { ...eventItemToAdd  } ]
}
