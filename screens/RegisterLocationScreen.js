import { Text, View, TouchableOpacity, Dimensions } from "react-native";
import React, { useLayoutEffect } from 'react';
import KeyboardScrollView from "../components/KeyboardScrollView";
import LocationLanguage from "../components/RegisterSteps/LocationLanguage";
import { ArrowLeftIcon } from "react-native-heroicons/solid";
import i18n from "../i18n";
const { width, height } = Dimensions.get('screen')
import BannerAdd from "../components/BannerAdd";
const RegisterLocationScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            title: `${i18n.t('location')} & ${i18n.t('language')}`,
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
            headerRight: () => (
                <View>
                    <TouchableOpacity style={{
                        marginLeft: 10
                    }} onPress={navigation.goBack} activeOpacity={0.5}>
                        <Text>{i18n.t('skip')}</Text>
                    </TouchableOpacity>
                </View >
            ),
        });
    }, []);
    return (
        <>
            <KeyboardScrollView>
                <View className="flex-1 mt-10 items-center justify-center  space-y-10">
                    <LocationLanguage navigation={navigation} />
                </View>
            </KeyboardScrollView>
            <View className="bg-white">
                <BannerAdd imgUrl='https://picsum.photos/600' title="testing" />
            </View>
        </>
    )
}

export default RegisterLocationScreen