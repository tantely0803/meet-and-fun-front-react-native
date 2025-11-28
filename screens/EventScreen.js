import { Image, ScrollView, Text, View, TouchableOpacity } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { ArrowLeftIcon, ThumbUpIcon } from 'react-native-heroicons/outline'
import i18n from '../i18n'

const EventScreen = () => {
    const navigation = useNavigation()
    const { params: {
        data
    }, } = useRoute();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,

        })
    }, [])

    const handleLikeEvent = () => {

    }

    const handleLikeIntersed = () => {

    }
    return (
        <ScrollView>
            <View>
                <Image source={{
                    uri: data.imgUrl
                }}
                    className="w-full h-56 bg-gray-300 p-34"
                />
            </View>

            <TouchableOpacity onPress={navigation.goBack} className="absolute top-14 left-5 p-2 bg-gray-100 rounded-full ">
                <ArrowLeftIcon size={20} color='gray' />
            </TouchableOpacity>
            <View className="px-4 mt-2">
                <View className="flex-row justify-between">
                    <Text className="font-semibold text-xl">{data.startDate}</Text>
                    <View className="flex-row gap-x-2">
                        <TouchableOpacity className=" border-[1px] border-slate-500 p-2 rounded-md" onPress={handleLikeEvent} >
                            <Text className="text-slate-500 font-semibold">{i18n.t('intersted')}</Text>
                            {/* <ThumbUpIcon size={20} color='blue' /> */}
                        </TouchableOpacity>
                        <TouchableOpacity className=" bg-blue-500 p-2 rounded-md" onPress={handleLikeIntersed} >
                            <Text className="text-white font-semibold">{i18n.t('like')}</Text>
                            {/* <ThumbUpIcon size={20} color='blue' /> */}
                        </TouchableOpacity>
                    </View>


                </View>

                <Text className="font-bold text-2xl">{data.title}</Text>

                <Text>{data.short_description}</Text>
            </View>



            {/* si le membre connecter est l'auter de l'event */}
            <View className="px-4 flex gap-y-2 mt-2">

                <TouchableOpacity className=" bg-slate-500 p-2 rounded-md flex- items-center" onPress={handleLikeEvent} >
                    <Text className="text-white font-semibold">{i18n.t('edit')}</Text>

                </TouchableOpacity>
                <TouchableOpacity className=" bg-red-500 p-2 rounded-md flex- items-center" onPress={handleLikeEvent} >
                    <Text className="text-white font-semibold">{i18n.t('delete')}</Text>

                </TouchableOpacity>
            </View>

        </ScrollView>
    )
}

export default EventScreen