export const updateNotificationItem = ( notificationItems , notificationToUpdate ) => {

        return notificationItems.map(
            notificationItem => notificationItem.id === notificationToUpdate.id
            ? notificationToUpdate
            : notificationItem
        )
   
}