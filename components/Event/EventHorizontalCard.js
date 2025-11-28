import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { StarIcon } from 'react-native-heroicons/solid'
import { LocationMarkerIcon, ThumbUpIcon, CalendarIcon } from 'react-native-heroicons/outline'
import { useNavigation } from '@react-navigation/native'
import i18n from '../../i18n'
import abbreviateNumber from '../../numberFormater'
const EventHorizontalCard = (props) => {
    const { data } = props
    const navigation = useNavigation()
    return (
        <TouchableOpacity
            onPress={() => {
                navigation.navigate("OneEvent", {
                    data
                })
            }}
            className="bg-white mr-3 shadow">
            <Image source={{
                url: data.imgUrl
            }}
                className='h-36 w-64 rounded-sm'
            />
            <View className="flex-1 w-64 px-3">
                <Text className="font-bold text-md pt-2 flex-1" numberOfLines={1}>{data.title}</Text>
            </View>
            <View className="px-3 pb-4">
                <View className="flex-row items-center space-x-1">
                    <LocationMarkerIcon color="gray" opacity={0.4} size={20} />
                    <Text className="text-xs text-gray-500"> {data.address}</Text>
                </View>

                <View className="flex-row items-center space-x-1">
                    <CalendarIcon color="gray" opacity={0.4} size={20} />
                    <Text className="text-xs text-gray-500"> {data.startDate}</Text>
                </View>

                <View className="flex-row items-center space-x-1" >
                    <ThumbUpIcon color="gray" opacity={0.4} size={20} />
                    <Text className="text-xs text-gray-500">{abbreviateNumber(data.likes)}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default EventHorizontalCard