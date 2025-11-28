import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Video } from 'expo-av'
import {
  ShareIcon,
  LockClosedIcon
} from "react-native-heroicons/solid"

const MemberListVideoScreen = (props) => {
  const { navigation } = props
  const [videos, setVideos] = useState([
    { id: 1, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 2, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: false },
    { id: 3, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 4, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 5, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 6, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 7, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 8, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 9, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true },
    { id: 10, uri: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', isPublic: true }
  ])

  const VideoRender = ({ data, index, }) => {

    return (
      <>
        {data.isPublic ?
          <TouchableOpacity className="w-1/3 h-32 object-cover pt-[1px] pl-[1px]" onPress={() => navigation.navigate('VideoPlayer', { uri: data.uri })}>
            {/* <Image source={{ uri: uri }} className="w-full h-32 object-cover" /> */}
            <Video
              className="h-32"
              source={{ uri: data.uri }}
              //useNativeControls
              presentFullscreenPlayer
              resizeMode="cover"

            />
          </TouchableOpacity> :

          <View className={`w-1/3 h-32 object-cover pt-[1px] pl-[1px] relative`}>
            <View className="absolute z-10 w-full h-full flex items-center justify-center">
              <LockClosedIcon color={'white'} size={40} />
            </View>
            <View className="w-full h-full blur-2xl bg-slate-300 " />
          </View>

        }
      </>

    )
  }

  return (
    <ScrollView className="flex-1 bg-slate-100">
      <View className="flex-row flex-wrap">
        {videos && videos.map((v, i) =>
        (
          <VideoRender index={i} key={v.id} data={v}
          />
        ))}
      </View>
    </ScrollView>
  )
}

export default MemberListVideoScreen