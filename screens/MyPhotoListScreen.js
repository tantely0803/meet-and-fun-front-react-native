import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import SimpleHeader from '../components/SimpleHeader'
import ImageView from "react-native-image-viewing";
import i18n from '../i18n';
const MyPhotoListScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,

        })
    }, [])
    const [photos, setPhotos] = useState([
        { id: 1, uri: 'https://picsum.photos/500?random=1' },
        { id: 2, uri: 'https://picsum.photos/500?random=2' },
        { id: 3, uri: 'https://picsum.photos/500?random=3' },
        { id: 4, uri: 'https://picsum.photos/500?random=4' },
        { id: 5, uri: 'https://picsum.photos/500?random=5' },
        { id: 6, uri: 'https://picsum.photos/500?random=6' },
        { id: 7, uri: 'https://picsum.photos/500?random=7' },
        { id: 8, uri: 'https://picsum.photos/500?random=8' },
        { id: 9, uri: 'https://picsum.photos/500?random=9' },
        { id: 10, uri: 'https://picsum.photos/500?random=10' },
        { id: 11, uri: 'https://picsum.photos/500?random=11' },
        { id: 12, uri: 'https://picsum.photos/500?random=12' },
        { id: 13, uri: 'https://picsum.photos/500?random=13' },
        { id: 14, uri: 'https://picsum.photos/500?random=14' }
    ])
    const [visible, setIsVisible] = useState(false);
    const [indexImage, setIndexImage] = useState(0);
    const PhotoRender = ({ uri, index }) => (
        <TouchableOpacity className="w-1/3 h-32 object-cover pt-[1px] pl-[1px]" onPress={() => { setIsVisible(true), setIndexImage(index) }}>
            <Image source={{ uri: uri }} className="w-full h-full " />
        </TouchableOpacity>
    )

    const Footer = (props) => (
        <View className=" h-52 p-2">
            <View className='absolute flex-row gap-x-2 top-2 right-2  w-full'>
                <TouchableOpacity className=" border-2 border-white h-auto p-2 rounded-lg flex-1" onPress={() => console.log(props)}>
                    {/* <ShareIcon size={30} color="white" /> */}
                    <Text className="text-white text-center ">{i18n.t('share')}</Text>

                </TouchableOpacity>
                <TouchableOpacity className=" border-2 border-red-500 h-auto p-2 rounded-lg flex-1" onPress={() => console.log(props)}>

                    <Text className="text-red-500 text-center ">{i18n.t('delete')}</Text>

                </TouchableOpacity>

            </View>

        </View>
    )

    return (
        <>
            <SimpleHeader hasBackButton title="Mes Photos" />
            <ScrollView className="flex-1 bg-slate-100">
                {/* to display image fullScreen */}
                <ImageView
                    images={photos}
                    imageIndex={indexImage}
                    visible={visible}
                    doubleTapToZoomEnabled
                    onRequestClose={() => setIsVisible(false)}
                    FooterComponent={Footer}
                />

                <View className="flex-row flex-wrap">
                    {photos && photos.map((p, i) => (
                        <PhotoRender index={i} key={i}
                            uri={p.uri} />
                    ))}
                </View>
            </ScrollView>
        </>

    )
}

export default MyPhotoListScreen