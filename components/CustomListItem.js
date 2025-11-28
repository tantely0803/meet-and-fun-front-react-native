import { View, Text } from 'react-native'
import React from 'react'
import { ListItem, Avatar } from 'react-native-elements'
const CustomListItem = (props) => {
    const { id, chatName, enterChat, last_msg } = props
    return (
        <ListItem onPress={() => enterChat(id, chatName)} key={id} bottomDivider>
            <Avatar rounded source={{ uri: "https://cencup.com/wp-content/uploads/2019/07/avatar-placeholder.png" }} />
            <ListItem.Content>
                <ListItem.Title className="font-semibold">
                    {chatName}
                </ListItem.Title>
                <ListItem.Subtitle numberOfLines={1} ellipsizeMode="tail">
                    {last_msg}
                </ListItem.Subtitle>
            </ListItem.Content>
            <Text className="text-xs text-gray-500">1 min ago</Text>
        </ListItem>
    )
}

export default CustomListItem