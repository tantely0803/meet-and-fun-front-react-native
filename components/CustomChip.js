import { View, Text } from 'react-native'
import React from 'react'

const CustomChip = (props) => {

    const { text } = props
    return (
        <View className="border-2 border-slate-400 rounded-full max-w-fit w-fit px-2 mr-2">
            <Text className="text-slate-500 text-xs">{text}</Text>
        </View>
    )
}

export default CustomChip