import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const Button = (props) => {
    const { text, onPress, onlyBorder, onlyColor, disabled } = props
    return (
        <TouchableOpacity
            onPress={onPress}
            className={`w-full 
    ${onlyBorder || onlyColor ? "bg-white" : disabled ? "bg-slate-500" : "bg-indigo-800"}
    p-3
    ${onlyBorder ? 'border-[2px]' : 'border-0px'}
    border-indigo-800
    rounded-lg
    mt-[20px]
    min-w-[150px]
    max-w-full
    `} >
            <Text className={`
      ${onlyBorder || onlyColor ? 'text-indigo-800 ' : 'text-white'}
      ${onlyBorder ? ' font-medium' : ' font-bold'}
      text-center`}>{text}</Text>
        </TouchableOpacity>
    )
}

export default Button