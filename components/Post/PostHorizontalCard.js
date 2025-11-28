import { StyleSheet, View, Text, TouchableOpacity, TouchableNativeFeedback, Image, Pressable } from 'react-native'
import React, { useState } from 'react'
import { StarIcon } from 'react-native-heroicons/solid'
import { LocationMarkerIcon, ClockIcon, ThumbUpIcon } from 'react-native-heroicons/outline'
import { useNavigation } from '@react-navigation/native'
import i18n from '../../i18n'
import moment from "moment"
import 'moment/locale/fr'
import { LinearGradient } from 'expo';
import ReactionBox from '../reactions/ReactionBox'
import abbreviateNumber from '../../numberFormater'
const PostHorizontalCard = (props) => {
    const { data } = props
    const navigation = useNavigation()
    const [reaction, setReaction] = useState()
    const [state, setState] = useState({
        open: true,
        url: 'http://i.imgur.com/LwCYmcM.gif'
    })
    const images = [
        { id: 'like', img: 'http://i.imgur.com/LwCYmcM.gif' },
        { id: 'love', img: 'http://i.imgur.com/k5jMsaH.gif' },
        { id: 'haha', img: 'http://i.imgur.com/f93vCxM.gif' },
        { id: 'yay', img: 'http://i.imgur.com/a44ke8c.gif' },
        { id: 'wow', img: 'http://i.imgur.com/9xTkN93.gif' },
    ];

    return (
        <TouchableOpacity className="bg-white mr-3 w-64 px-4 py-2 gap-y-2 rounded"
            onPress={() => { navigation.navigate('OnePost', { data }) }}>

            <View className="flex-row gap-x-2">
                <View>
                    <Image source={{
                        url: data.user.profileImgUrl
                    }}
                        className='h-8 w-8  rounded-full object-contain'
                    />
                </View>

                <View className="flex-1">
                    <Text className="font-bold text-sm ">{data.user.username}</Text>
                    <Text className="font-medium text-xs text-gray-500 flex-1">{moment(data.createdAt).fromNow()}</Text>
                </View>
            </View>

            <View className="flex-row">
                <View className="relative min-h-20 h-20 p-1 w-2/3">
                    <Text numberOfLines={5} className="text-sm font-light">{data.text}</Text>

                </View>

                <View className="w-1/3">
                    <Image source={{
                        url: data.user.profileImgUrl
                    }}
                        className='h-20 w-full object-contain '
                        blurRadius={90}
                    />

                </View>
            </View>



            <View className="flex-row gap-x-1">
                <Text numberOfLines={1} className="text-xs font-semibold">{abbreviateNumber(data.likes)}</Text>
                <Text className="text-xs font-semibold">{i18n.t('like')}</Text>
            </View>
            <View className="w-20">
                <ReactionBox />
            </View>



        </TouchableOpacity >
    )
}

export default PostHorizontalCard
