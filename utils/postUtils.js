export const addPostItem = ( postItems , postItemToAdd ) => {
    return [ ...postItems , { ...postItemToAdd  } ]
}
