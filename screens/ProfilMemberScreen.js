import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { ArrowLeftIcon, CheckCircleIcon, BadgeCheckIcon } from "react-native-heroicons/solid";
import BottomTabView from '../components/Members/BottomTabView.js';
import BadgeCheck from '../components/BadgeCheck.js';
import CustomChip from '../components/CustomChip.js';
import i18n from '../i18n.js';
import SimpleHeader from '../components/SimpleHeader.js';
const ProfilMemberScreen = (props) => {
    const { navigation, route } = props
    const { data } = route.params
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,
            headerTitle: () => (
                <View className="flex-row items-center gap-x-2">
                    <Text className="font-semibold text-sm">{data.username} </Text>
                    {/* <BadgeCheck type={type} /> */}
                </View>
            ), //get member username from rout props
            headerBackTitleVisible: false,
            headerLeft: () => (
                <View>
                    <TouchableOpacity style={{
                        marginLeft: 10
                    }} onPress={() => navigation.goBack()} activeOpacity={0.5}>
                        <ArrowLeftIcon color="black" />
                    </TouchableOpacity>
                </View >
            ),

        });
    }, []);
    return (
        <>
            <SimpleHeader hasBackButton title={data.username} />

            <View className="flex-row  space-x-5 items-center p-4 bg-white w-full">
                <Image source={{ uri: data.profileImgUrl }} className="h-20 w-20 object-contain  rounded-full mx-auto" />

                <View className="flex justify-start h-full gap-y-1">
                    <Text numberOfLines={1} className="text-lg font-bold">{data.firstName} {data.lastName}</Text>
                    {/* {data.sexe === "M" ?
                        <Text className="text-xs font-light">{i18n.t('male')} , {data.sexe} {data.age}</Text> :
                        <Text className="text-xs font-light">{i18n.t('female')} , {data.age}</Text>
                    } */}
                    <Text className="text-md font-medium">{data.sexe} {data.age}</Text>

                    <TouchableOpacity
                        className=" bg-slate-400 rounded w-fit flex-row items-center justify-center p-1 max-w-[80px] "
                    >
                        <Text className="text-white text-sm font-bold "> {i18n.t('chat')}</Text>
                    </TouchableOpacity>
                </View>

            </View>

            <View className="flex  items-center pb-3 bg-white w-full">

                <ScrollView horizontal contentContainerStyle={{
                    paddingHorizontal: 15
                }}
                    showsHorizontalScrollIndicator={false}
                    className="mt-2"
                >
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />
                    <CustomChip text={"Music"} />

                </ScrollView>

            </View >

            {/* <Text>ProfilMemberScreen ewre</Text> */}
            <BottomTabView />

        </>
    )
}

export default ProfilMemberScreen