import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { StarIcon } from 'react-native-heroicons/solid'
import { LocationMarkerIcon, ClockIcon, ThumbUpIcon } from 'react-native-heroicons/outline'
import { BadgeCheckIcon } from 'react-native-heroicons/solid'
import { useNavigation } from '@react-navigation/native'
import BadgeCheck from '../BadgeCheck'
import i18n from '../../i18n'
const PartnerCard = (props) => {
    const { data } = props
    const navigation = useNavigation()
    return (
        <View className="bg-white mr-3">
            <TouchableOpacity
                onPress={() => navigation.navigate('ProfilMember', { data })} //pass username as params for member profile
            >
                <Image source={{
                    url: data.profileImgUrl
                }}
                    className='h-60  rounded-sm object-contain'
                />
            </TouchableOpacity>
            <View className="flex-row items-center flex-1 w-64 px-3 pt-2">
                <Text className="font-bold text-sm ">{data.username} </Text>
                <BadgeCheck type={data.type} />
            </View>
            <View className="flex-1 w-64 px-3 py-1">
                <Text numberOfLines={2} className="text-xs font-light">{data.short_description}</Text>
            </View>
            <TouchableOpacity className="px-3 pb-4 w-full">
                <View className="flex-row items-center space-x-1 justify-center bg-indigo-600 w-fit p-1 rounded" >
                    <ThumbUpIcon color="white" size={20} />
                    <Text className="text-sm text-white">{i18n.t('like')}</Text>
                </View>
            </TouchableOpacity>


        </View>
    )
}

export default PartnerCard