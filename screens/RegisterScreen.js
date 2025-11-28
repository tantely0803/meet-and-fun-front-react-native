import { View, TouchableOpacity, Dimensions } from "react-native";
import React, { useLayoutEffect } from 'react';
import KeyboardScrollView from "../components/KeyboardScrollView";
import RegisterForm from "../components/RegisterForm";
import { ArrowLeftIcon } from "react-native-heroicons/solid";
import i18n from "../i18n";
const { width, height } = Dimensions.get('screen')
import BannerAdd from "../components/BannerAdd";
const RegisterScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            title: i18n.t('register'),
            headerBackTitleVisible: false,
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
    }, [navigation]);
    return (
        <>
            <KeyboardScrollView>
                <View className="flex-1 mt-20 items-center justify-center  space-y-10">
                    <RegisterForm navigation={navigation} />
                </View>
            </KeyboardScrollView>
            <View className="bg-white">
                <BannerAdd imgUrl='https://picsum.photos/500' title="testing" />
            </View>
        </>
    )
}

export default RegisterScreen