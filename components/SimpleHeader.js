import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import {
    ArrowLeftIcon,
    PencilIcon,
    ChevronLeftIcon
} from "react-native-heroicons/outline"
import { useNavigation } from '@react-navigation/native'
const SimpleHeader = ({ title, rightComponent, hasBackButton }) => {
    const navigation = useNavigation()
    return (
        <View className="flex-row justify-between items-center space-x-2 px-5 py-3 pt-14 bg-white w-full">

            {hasBackButton ?
                <TouchableOpacity className="flex-none w-10 " onPress={() => navigation.goBack()}>
                    <ArrowLeftIcon color='black' />
                </TouchableOpacity>
                : <View className="flex-none w-10 "></View>}


            {title ?
                <Text className="text-xl font-semibold grow text-center ">{title}</Text>
                : <View className="grow"></View>}

            {rightComponent ?
                <View className="flex-none w-10 ">
                    {rightComponent}
                </View>
                : <View className="flex-none w-10"></View>
            }
        </View>

    )
}

export default SimpleHeader