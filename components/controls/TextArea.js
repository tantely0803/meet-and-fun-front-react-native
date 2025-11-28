import { View, Text, TextInput } from 'react-native'
import React from 'react'

const TextArea = (props) => {
    const { label, name, value, error = null, onChange, placeholder, numberOfLines } = props
    return (
        <View className="flex gap-y-2">
            <Text>{label}</Text>
            <View className=" space-x-2 flex-1 bg-gray-100 p-1 ">
                <TextInput
                    multiline={true}
                    numberOfLines={numberOfLines}
                    placeholder={placeholder}
                    keyboardType="default"
                    className="rounded w-full min-h-10 h-32"
                    onChangeText={onChange}
                    value={value}
                />
            </View>
        </View>
    )
}

export default TextArea