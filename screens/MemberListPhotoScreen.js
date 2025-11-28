import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import ImageView from "react-native-image-viewing";
import i18n from '../i18n';
import {
    ShareIcon,
    LockClosedIcon,
    ThumbUpIcon,
    ShieldExclamationIcon
} from "react-native-heroicons/solid"


const MemberListPhotoScreen = () => {

    const [photos, setPhotos] = useState([
        { id: 1, uri: 'https://picsum.photos/500?random=1', isPublic: true },
        { id: 2, uri: 'https://picsum.photos/500?random=2', isPublic: false },
        { id: 3, uri: 'https://picsum.photos/500?random=3', isPublic: false },
        { id: 4, uri: 'https://picsum.photos/500?random=4', isPublic: true },
        { id: 5, uri: 'https://picsum.photos/500?random=5', isPublic: true },
        { id: 6, uri: 'https://picsum.photos/500?random=6', isPublic: true },
        { id: 7, uri: 'https://picsum.photos/500?random=7', isPublic: true },
        { id: 8, uri: 'https://picsum.photos/500?random=8', isPublic: true },
        { id: 9, uri: 'https://picsum.photos/500?random=9', isPublic: true },
        { id: 10, uri: 'https://picsum.photos/500?random=10', isPublic: true },
        { id: 11, uri: 'https://picsum.photos/500?random=11', isPublic: true },
        { id: 12, uri: 'https://picsum.photos/500?random=12', isPublic: true },
        { id: 13, uri: 'https://picsum.photos/500?random=13', isPublic: true },
        { id: 14, uri: 'https://picsum.photos/500?random=14', isPublic: true }
    ])
    const [visible, setIsVisible] = useState(false);
    const [indexImage, setIndexImage] = useState(0);

    const handleLike = () => {
        console.log('Like is pressed')
    }
    const handleShare = () => {
        console.log('Share is pressed')
    }

    const handelReport = () => {
        console.log('Report is pressed')
    }
    const PhotoRender = ({ data, index }) => (
        <>
            {data.isPublic ?
                <TouchableOpacity className={`w-1/3 h-32 object-cover pt-[1px] pl-[1px]`} onPress={() => { setIsVisible(true), setIndexImage(index) }}>
                    <Image source={{ uri: data.uri }} className="w-full h-full " />
                </TouchableOpacity>
                :
                <View className={`w-1/3 h-32 object-cover pt-[1px] pl-[1px] relative`}>
                    <View className="absolute z-10 w-full h-full flex items-center justify-center">
                        <LockClosedIcon color={'white'} size={40} />
                    </View>
                    <Image source={{ uri: data.uri }} className="w-full h-full " blurRadius={90} />
                </View>

            }
        </>
    )
    const Footer = (props) => (
        <View className=" h-52 p-2 justify-end  ">
            {/* <TouchableOpacity className="absolute flex items-center top-2 right-2 border-2 border-white h-auto p-2 rounded-lg w-fit" onPress={() => console.log(props)}>
               
                <Text className="text-white ">{i18n.t('share')}</Text>
            </TouchableOpacity> */}
            <View className="absolute flex-row gap-x-5 items-center top-2 right-2  h-auto p-2 ">
                <TouchableOpacity onPress={handleLike}>
                    <ThumbUpIcon size={30} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleShare}>
                    <ShareIcon size={30} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={handelReport}>
                    <ShieldExclamationIcon size={30} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    )
    return (
        <ScrollView className="flex-1 bg-slate-100">
            {/* to display image fullScreen */}
            <ImageView
                images={photos.filter(p => p.isPublic)} // filte only public photo
                imageIndex={indexImage}
                visible={visible}
                doubleTapToZoomEnabled
                onRequestClose={() => setIsVisible(false)}
                FooterComponent={Footer}
            />

            <View className="flex-row flex-wrap">
                {photos && photos.map((p, i) => (
                    <PhotoRender index={i} key={i}
                        data={p} />
                ))}
            </View>
        </ScrollView>
    )
}

export default MemberListPhotoScreen