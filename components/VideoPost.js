import { View, Text, TouchableOpacity } from 'react-native'
import { Video } from 'expo-av'
import React from 'react'
import { XIcon } from 'react-native-heroicons/outline'

const VideoPost = (props) => {
    const { uri, setVideo } = props
    return (
        <View className="p-4 bg-slate-200 w-full">
            <View className="relative h-auto">
                <TouchableOpacity onPress={() => setVideo(null)} className="absolute z-10 -top-3 -left-2 p-1 bg-white rounded-full ">
                    <XIcon size={15} color='red' />
                </TouchableOpacity>
                <Video
                    className="h-64"
                    source={{ uri: uri }}
                    useNativeControls
                    resizeMode="contain" />
            </View>

        </View>
    )
}

export default VideoPost
