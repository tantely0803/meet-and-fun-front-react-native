import { View, Text } from 'react-native'
import React from 'react'
import { BadgeCheckIcon } from 'react-native-heroicons/solid'

const BadgeCheck = ({ type }) => {
    return (<BadgeCheckIcon color={type == "gold" ? "#fbbf24" : "#9ca3af"} size={20} />)
}

export default BadgeCheck