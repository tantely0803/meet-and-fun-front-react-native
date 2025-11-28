export const addGroupItem = ( groupItems , groupItemToAdd ) => {
    return [ ...groupItems , { ...groupItemToAdd  } ]
}
