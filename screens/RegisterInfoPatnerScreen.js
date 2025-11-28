import { Text, View, TouchableOpacity, Dimensions } from "react-native";
import React, { useLayoutEffect } from 'react';
import KeyboardScrollView from "../components/KeyboardScrollView";
import InfoPartner from "../components/RegisterSteps/InfoPartner";
import { ArrowLeftIcon } from "react-native-heroicons/solid";
import i18n from "../i18n";
const { width, height } = Dimensions.get('screen')
import BannerAdd from "../components/BannerAdd";
const RegisterInfoPatnerScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            title: i18n.t('partnerInfo'),
            headerBackTitleVisible: false,
            headerStyle: {
                backgroundColor: '#7dd3fc',
            },
            headerLeft: () => (
                <View>
                    <TouchableOpacity style={{
                        marginLeft: 10
                    }} onPress={navigation.goBack} activeOpacity={0.5}>
                        <ArrowLeftIcon color="black" />
                    </TouchableOpacity>
                </View >
            ),

        });
    }, []);
    return (
        <>
            <KeyboardScrollView>
                <View className="flex-1 mt-20 items-center justify-center  space-y-10">
                    <InfoPartner navigation={navigation} />
                </View>
            </KeyboardScrollView>
            <View className="bg-white">
                <BannerAdd imgUrl='https://picsum.photos/600' title="testing" />
            </View>
        </>
    )
}

export default RegisterInfoPatnerScreen