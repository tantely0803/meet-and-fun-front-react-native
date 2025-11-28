import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { LocationMarkerIcon, ClockIcon, ThumbUpIcon } from 'react-native-heroicons/outline'
import i18n from '../../i18n'
const PartnerCardVertical = (props) => {
    const { data } = props
    const navigation = useNavigation()
    return (
        <TouchableOpacity
            onPress={() => navigation.navigate('ProfilMember', { data })}
            className="mt-1 bg-white shadow px-4 py-2 flex-row gap-x-2 items-center">
            <Image source={{
                url: data.profileImgUrl
            }}
                className='h-12 w-12  rounded-full object-contain'
            />

            <View className="flex-1" >
                <Text className="font-semibold text-lg" numberOfLines={1}>{data.username}</Text>
                <Text numberOfLines={2}>{data.bio}</Text>
            </View>

            <TouchableOpacity >
                <ThumbUpIcon color="#2563eb" size={25} />
            </TouchableOpacity>

        </TouchableOpacity >
    )
}

export default PartnerCardVertical