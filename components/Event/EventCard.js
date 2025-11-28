import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { CalendarIcon, ThumbUpIcon, LocationMarkerIcon } from 'react-native-heroicons/outline'

const EventCard = (props) => {
    const navigation = useNavigation()
    const { data } = props
    return (
        <TouchableOpacity
            className="mb-4 border-1.5 bg-slate-100 rounded-tl-lg rounded-tr-lg"
            onPress={() => {
                navigation.navigate("OneEvent", {
                    data
                })
            }}>
            <Image source={{
                url: data.imgUrl
            }}
                className='h-48 w-full object-contain rounded-tl-lg rounded-tr-lg'
            />
            <View className="p-2">

                <Text className="font-bold text-xl">{data.title}</Text>
                <View className="flex-row items-center space-x-1">
                    <LocationMarkerIcon color="gray" opacity={0.4} size={20} />
                    <Text className="text-xs text-gray-500"> Nearby . {data.address}</Text>
                </View>

                <View className="flex-row items-center space-x-1">
                    <CalendarIcon color="gray" opacity={0.4} size={20} />
                    <Text className="text-xs text-gray-500"> {data.startDate}</Text>
                </View>


                <View className="flex-row items-center space-x-1" >
                    <ThumbUpIcon color="gray" opacity={0.4} size={20} />
                    <Text className="text-xs text-gray-500">{data.likes}</Text>
                </View>
            </View>


        </TouchableOpacity>
    )
}

export default EventCard