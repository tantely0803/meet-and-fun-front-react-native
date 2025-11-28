import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Video } from 'expo-av'
import { ThumbUpIcon } from 'react-native-heroicons/outline'
import Button from '../Button'
import i18n from '../../i18n'
function MosaiqueVideo(props) {
    const { navigation } = props
    const [videos, setVideos] = useState([
        { id: 1, uri: 'https://res.cloudinary.com/dh5lsvf0v/video/upload/v1654583683/samples/sea-turtle.mp4' },
        { id: 2, uri: 'https://res.cloudinary.com/dh5lsvf0v/video/upload/v1654583685/samples/elephants.mp4' },
        { id: 3, uri: 'https://res.cloudinary.com/dh5lsvf0v/video/upload/v1654583687/samples/cld-sample-video.mp4' },
        { id: 4, uri: 'https://res.cloudinary.com/dh5lsvf0v/video/upload/v1654583687/samples/cld-sample-video.mp4' },
        { id: 5, uri: 'https://res.cloudinary.com/dh5lsvf0v/video/upload/v1654583687/samples/cld-sample-video.mp4' },

    ])

    const VideoRender = ({ uri, index, }) => {

        return (

            // <View className="w-1/3  border-[1px] border-slate-200 bg-white">
            //     <TouchableOpacity className=" h-32 object-cover pt-[1px] pl-[1px]" onPress={() => navigation.navigate('VideoPlayer', { uri })}>
            //         {/* <Image source={{ uri: uri }} className="w-full h-32 object-cover" /> */}
            //         <Video
            //             className="h-32"
            //             source={{ uri: uri }}
            //             //useNativeControls
            //             presentFullscreenPlayer
            //             resizeMode="cover" />
            //     </TouchableOpacity>
            //     <View className="p-4">
            //         <TouchableOpacity className="bg-blue-500 flex p-2 items-center rounded-md ">

            //             <Text className="font-semibold text-white">
            //                 {i18n.t('like')}
            //             </Text>
            //         </TouchableOpacity>

            //     </View>
            // </View>

            <TouchableOpacity className="w-1/3 h-32 object-cover pt-[1px] pl-[1px]" onPress={() => navigation.navigate('VideoPlayer', { uri })}>
                {/* <Image source={{ uri: uri }} className="w-full h-32 object-cover" /> */}
                <Video
                    className="h-32"
                    source={{ uri: uri }}
                    //useNativeControls
                    presentFullscreenPlayer
                    resizeMode="cover" />
            </TouchableOpacity>

        )
    }
    return (
        <ScrollView className="flex-1 bg-slate-100">
            <View className="flex-row flex-wrap">
                {videos && videos.map((v, i) =>
                (
                    <VideoRender
                        index={i}
                        key={v.id}
                        uri={v.uri}

                    />
                ))}
            </View>
        </ScrollView>
    )
}

export default MosaiqueVideo