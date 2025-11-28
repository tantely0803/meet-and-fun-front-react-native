import { View, Text, SafeAreaView, TouchableOpacity, Image, ScrollView } from 'react-native'
import React, { useLayoutEffect } from 'react'
import {
    TrendingUpIcon,
    ArrowLeftIcon,
    PencilIcon, CameraIcon,
    BellIcon, UserGroupIcon,
    NewspaperIcon, CalendarIcon, SearchIcon, FlagIcon, ChatIcon, VideoCameraIcon, PhotographIcon
} from "react-native-heroicons/solid"
import * as ImagePicker from "expo-image-picker";
import BannerAdd from '../components/BannerAdd';
import SimpleHeader from '../components/SimpleHeader';
import i18n from '../i18n';
import { Avatar } from 'react-native-elements';
const Menu = ({ icon, text, onPress }) => (
    <View className="w-1/2 ">
        <TouchableOpacity
            className=" p-3 border-[1px] border-slate-100 bg-slate-100 rounded-lg m-1 shadow-sm"
            onPress={onPress}
        >
            <>
                {icon}
            </>
            <Text className="font-semibold text-slate-700">
                {text}
            </Text>
        </TouchableOpacity>
    </View>

)
const MyProfilScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false
        });
    }, [navigation]);

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [3, 3],
            quality: 1,
        });
        setImage(result.uri)

    };
    return (
        <View className="flex-1 bg-white ">
            <SimpleHeader title={'Menu'} rightComponent={<TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
                <PencilIcon color='black' />
            </TouchableOpacity>} />

            <ScrollView>
                <BannerAdd imgUrl='https://picsum.photos/500' />

                <View className="flex-row  relative items-center mt-10 gap-2 p-4">
                    <View>

                        <Avatar size={'medium'} rounded source={{ uri: "https://enappd.com/static/images/avatar.png" }} />
                        {/* <Image source={{
                            uri: 'https://enappd.com/static/images/avatar.png'
                        }}
                            className='h-[100px] w-[100px]  bg-gray-300 p-4 rounded-full'

                        /> */}
                        {/* <TouchableOpacity
                            onPress={pickImage}
                            className="bg-white border-2 border-slate-200 absolute rounded-full p-1 right-0">
                            <CameraIcon name="arrowleft" size={24} color="black" />
                        </TouchableOpacity> */}

                    </View>
                    <View>
                        <Text className="font-semibold text-lg">Username</Text>
                    </View>

                </View>


                {/* <View className="flex-row gap-x-5 items-center justify-center mt-5 mb-5">
                    <View className="flex items-center justify-center ">
                        <Text className="font-semibold text-md">2000</Text>
                        <Text className="font-semibold text-xs">Likes</Text>
                    </View>

                    <View className="flex items-center justify-center ">
                        <Text className="font-semibold text-md">550</Text>
                        <Text className="font-semibold text-xs">Visites</Text>
                    </View>
                </View> */}



                <View className="flex-row flex-wrap px-4">

                    <Menu
                        icon={<BellIcon size={28} color="#38bdf8" />}
                        text="Notifications"
                        onPress={() => navigation.navigate("Notification")}
                    />
                    <Menu
                        icon={<UserGroupIcon size={28} color="#a855f7" />}
                        text="Groupes"
                        onPress={() => navigation.navigate("MyGroupList")}
                    />

                    <Menu
                        icon={<NewspaperIcon size={28} color="#ec4899" />}
                        text="Mes Posts"
                        onPress={() => navigation.navigate("MyPost")}

                    />

                    <Menu
                        icon={<CalendarIcon size={28} color="#f43f5e" />}
                        text="Events"
                        onPress={() => navigation.navigate("AllListEvent")}
                    />

                    <Menu
                        icon={<SearchIcon size={28} color="#22c55e" />}
                        text="Rechercher"
                        onPress={() => navigation.navigate("Search")}
                    />
                    <Menu
                        icon={<FlagIcon size={28} color="#1d4ed8" />}
                        text="Pages"
                        onPress={() => navigation.navigate("PartnerList")}
                    />
                    <Menu
                        icon={<ChatIcon size={28} color="#eab308" />}
                        text="Chat"
                        onPress={() => navigation.navigate("Conversation")}
                    />
                    <Menu
                        icon={<PhotographIcon size={28} color="#9333ea" />}
                        text="Photos"
                        onPress={() => navigation.navigate("MyPhotoList")}
                    />
                    <Menu
                        icon={<VideoCameraIcon size={28} color="#3b82f6" />}
                        text="Videos"
                        onPress={() => navigation.navigate("MyVideoList")}
                    />
                    <Menu
                        icon={<TrendingUpIcon size={28} color="#f97316" />}
                        text="Statistics"
                        onPress={() => navigation.navigate("MyStatistic")}
                    />
                </View>

                <BannerAdd imgUrl='https://picsum.photos/500' />
            </ScrollView>
        </View>
    )
}

export default MyProfilScreen