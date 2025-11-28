import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useLayoutEffect, useState } from 'react'
import { PhotographIcon, VideoCameraIcon, ThumbUpIcon, ShieldExclamationIcon } from "react-native-heroicons/solid"
import { ListItem, Avatar } from 'react-native-elements'
import moment from "moment"
import ImageView from "react-native-image-viewing";
//import 'moment/locale/fr'
const NotificationScreen = (props) => {
  const { navigation, route } = props
  const [visible, setIsVisible] = useState(false);
  const [image, setImage] = useState([]);
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "Notifications",

      headerBackTitleVisible: false,
      // headerLeft: () => (
      //   <View>
      //     <TouchableOpacity style={{
      //       marginLeft: 10
      //     }} onPress={() => navigation.goBack()} activeOpacity={0.5}>
      //       <ArrowLeftIcon color="black" />
      //     </TouchableOpacity>
      //   </View >
      // ),

    });
  }, []);

  const [notif, setNotifications] = useState([
    {
      id: 1,
      member: {
        id: 1,
        username: "sitraka"
      },
      likeEvent: {},
      sharePhoto: {
        memberid: 1,
        photoid: {
          uri: 'https://picsum.photos/500?random=1'
        }
      },
      shareVideo: {},
      type: "photo",
      text: "Partage Video",
      createdAt: "2022-07-28 22:46:58",
      isSeen: false,
    },
    {
      id: 2,
      member: {
        id: 1,
        username: "omen"
      },
      likeEvent: {},
      sharePhoto: {},
      shareVideo: {
        memberid: 1,
        videoid: {
          uri: 'https://res.cloudinary.com/dh5lsvf0v/video/upload/v1654583683/samples/sea-turtle.mp4'
        }
      },
      type: "video",
      text: "Partage Photo",
      isSeen: false,
      createdAt: "2022-07-28 22:46:58"
    },
    {
      id: 3,
      member: {
        id: 1,
        username: "test"
      },
      likeEvent: {
        memberid: 1,
        eventid: {
          id: 1,
          imgUrl: "https://picsum.photos/500",
          title: "Event 1",
          short_description: "This a short description This a short description This a short description This a short description",
          address: "123 Soleil",
          startDate: "11/04/2022",
          likes: "2000"
        }
      },
      sharePhoto: {},
      shareVideo: {},
      type: "likeEvent",
      text: "Like Event",
      isSeen: true,
      createdAt: "2022-07-28 22:46:58"
    }
  ])

  const getColor = (type) => {
    switch (true) {
      case type === "photo":
        return 'bg-green-600'
        break;
      case type === "video":
        return 'bg-pink-600'
      case type === "likeEvent":
        return 'bg-indigo-600'
      default:
        break;
    }

  }

  const handleLikePhoto = () => {
    console.log('Like is pressed')
  }

  const handelReport = () => {
    console.log('Report is pressed')
  }

  const handleClick = (data) => {

    switch (true) {
      case data.type === "photo":
        setIsVisible(true)
        setImage([data.sharePhoto.photoid])
        //doive etre   { id: 1, uri: 'https://picsum.photos/500?random=1', isPublic: true },
        //console.log(data.sharePhoto.photoid.uri)
        break;
      case data.type === "video":
        navigation.navigate('VideoPlayer', { uri: data.shareVideo.videoid.uri })
        break;
      //console.log(data)
      case data.type === "likeEvent":
        navigation.navigate('OneEvent', { data: data.likeEvent.eventid })
        console.log(data.likeEvent.eventid)
        break;
      default:
        break;
    }

  }

  //image view footer 
  const Footer = (props) => (
    <View className=" h-52 p-2 justify-end  ">
      <View className="absolute flex-row gap-x-5 items-center top-2 right-2  h-auto p-2 ">
        <TouchableOpacity onPress={handleLikePhoto}>
          <ThumbUpIcon size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={handelReport}>
          <ShieldExclamationIcon size={30} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  )


  //card list notification
  const CustomNotifCard = ({ data }) => (
    <ListItem onPress={() => handleClick(data)} bottomDivider containerStyle={{
      backgroundColor: data.isSeen ? 'white' : '#dbeafe'
    }}>
      <View className="relative">
        <Avatar
          title={data.member.username}
          rounded size="medium" source={{ uri: "https://picsum.photos/500?random=14" }} />

        <View className={`absolute -bottom-1 -right-2 ${getColor(data.type)} p-[1px] rounded-full`}>
          {data.type === 'photo' ?
            <PhotographIcon color={'white'} /> :
            data.type === 'video' ?
              < VideoCameraIcon color={'white'} /> :
              data.type === 'likeEvent' ?
                <ThumbUpIcon color={'white'} /> :
                <View></View>
          }

        </View>

      </View>

      <ListItem.Content>
        <ListItem.Title className="font-semibold">
          {data.member.username}
        </ListItem.Title>
        <ListItem.Subtitle numberOfLines={1} ellipsizeMode="tail">
          {data.text}
        </ListItem.Subtitle>
        <Text className="text-xs text-gray-500">{moment(data.createdAt).fromNow()}</Text>
      </ListItem.Content>

    </ListItem>
  )

  return (
    <>
      {/* to display image fullScreen for share photo */}
      {image ?

        <ImageView
          images={image} // filte only public photo
          imageIndex={0}
          visible={visible}
          doubleTapToZoomEnabled
          onRequestClose={() => setIsVisible(false)}
          FooterComponent={Footer}
        /> : <View>
        </View>}


      <ScrollView showsVerticalScrollIndicator={false}>
        {notif && notif.map((n, i) => (
          <CustomNotifCard key={i} data={n} />
        ))}
      </ScrollView>
    </>

  )
}

export default NotificationScreen
