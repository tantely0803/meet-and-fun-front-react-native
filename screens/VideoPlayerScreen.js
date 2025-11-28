import { View, Text, TouchableOpacity, Image } from 'react-native'
import React, { useLayoutEffect, useState, useRef } from 'react'
import { Video } from 'expo-av'
import { XIcon, ArrowLeftIcon } from "react-native-heroicons/outline"
import { ThumbUpIcon, PlayIcon, PauseIcon, ShieldExclamationIcon } from "react-native-heroicons/solid"
import StatusBar from 'expo-status-bar'
import i18n from '../i18n'
import Slider from '@react-native-community/slider';

const SeekBar = ({
    positionMillis,
    durationMillis,
    sliderValue
}) => {
    sliderValue = positionMillis / durationMillis
    return (
        <View className="h-20 bg-red-500">
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1 }} />
                <Text className="w-40 font-semibold text-sm">
                    {positionMillis + ' / ' + durationMillis}
                </Text>
            </View>
            <Slider
                tapToSeek
                minimumValue={0}
                maximumValue={1}
                value={sliderValue || 0}
                //style={styles.slider}
                minimumTrackTintColor='#fff'
                maximumTrackTintColor='rgba(255, 255, 255, 0.14)'
            />
        </View>
    );
};
const VideoPlayerScreen = (props) => {
    const { navigation, route } = props
    const [status, setStatus] = useState({});
    const video = useRef(null);
    useLayoutEffect(() => {
        navigation.setOptions({
            title: "",
            headerTitleShown: false,
            headerBackTitleVisible: false,
            headerStyle: {
                backgroundColor: '#000',
            },
            headerShown: false,
            headerLeft: () => (
                <View></View>
            ),
            // headerLeft: () => (
            //     <View className="flex-row items-center gap-x-2 ">
            //         <TouchableOpacity
            //             style={{
            //                 marginLeft: 10
            //             }} onPress={() => navigation.goBack()} activeOpacity={0.5}>
            //             <ArrowLeftIcon color="white" />
            //         </TouchableOpacity>
            //     </View >
            // ),
            headerRight: () => (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <XIcon color="white" />
                </TouchableOpacity>
            )
        })
    }, [])
    return (
        <View className="flex-1 bg-black justify-center ">


            <TouchableOpacity onPress={navigation.goBack} className="z-10 absolute top-14 left-5 p-2 bg-slate-100 rounded-full ">
                <ArrowLeftIcon size={20} color='gray' />
            </TouchableOpacity>

            <TouchableOpacity
                activeOpacity={'1'}
                className=" bg-transparent h-full" onPress={() =>
                    status.isPlaying ? video.current.pauseAsync() : video.current.playAsync()}>
                <Video
                    ref={video}
                    className="h-full z-20"
                    source={{ uri: route.params.uri }}
                    isLooping
                    onPlaybackStatusUpdate={status => setStatus(() => status)}
                    shouldPlay
                    usePoster
                    //presentFullscreenPlayer={false}
                    resizeMode="contain"
                    useNativeControls
                />

            </TouchableOpacity>
            <TouchableOpacity
                activeOpacity={'1'}
                onPress={() =>
                    status.isPlaying ? video.current.pauseAsync() : video.current.playAsync()}
                className="z-10 absolute transform translate-x-1/2 translate-y-1/2  w-full flex items-center">
                {status.isPlaying ? <></> : <PlayIcon color='white' size={100} />}
            </TouchableOpacity>

            <View className="z-10 absolute bottom-40 px-2 w-full flex-row items-center">
                {/* User who pusblish the video */}
                <Image source={{ uri: 'https://picsum.photos/500?random=1' }} className="h-8 w-8 object-contain  rounded-full mx-auto" />

                <Text className="text-sm font-semibold text-white"> Username </Text>

                {/* <SeekBar
                    durationMillis={status.durationMillis}
                    positionMillis={status.positionMillis}
                    sliderValue={status.sliderValue}
                /> */}

            </View>

            <View className="z-10 absolute bottom-40 right-2 p-2  gap-y-5">
                <TouchableOpacity onPress={navigation.goBack} >
                    <ThumbUpIcon size={30} color='white' />
                </TouchableOpacity>

                <TouchableOpacity onPress={navigation.goBack}>
                    <ShieldExclamationIcon size={30} color='white' />
                </TouchableOpacity>

            </View>


            {/* 
            <View className="mt-2 mx-4">
                <TouchableOpacity className=" flex p-2 items-center rounded-md border-2 border-white ">
                    <Text className="font-semibold text-white">
                        {i18n.t('like')}
                    </Text>
                </TouchableOpacity>
            </View> */}
        </View>
    )
}

export default VideoPlayerScreen