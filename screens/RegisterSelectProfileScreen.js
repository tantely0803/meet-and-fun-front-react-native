import { Text, View, TouchableOpacity, Dimensions } from "react-native";
import React, { useLayoutEffect } from 'react';
import KeyboardScrollView from "../components/KeyboardScrollView";
import SelectProfilePicture from "../components/RegisterSteps/SelectProfilePicture";
import { ArrowLeftIcon } from "react-native-heroicons/solid";
import i18n from "../i18n";
const { width, height } = Dimensions.get('screen')
import BannerAdd from "../components/BannerAdd";
const RegisterSelectProfileScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            title: i18n.t('profilePicture'),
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
                <View className="flex-1 mt-20 items-center justify-center  space-y-10">
                    <SelectProfilePicture navigation={navigation} />
                </View>
            </KeyboardScrollView>
            <View className="bg-white">
                <BannerAdd imgUrl='https://picsum.photos/600' title="testing" />
            </View>
        </>
    )
}

export default RegisterSelectProfileScreen