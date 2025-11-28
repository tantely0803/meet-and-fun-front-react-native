import { StyleSheet, View, Text, Animated, FlatList, Image, Dimensions, SafeAreaView } from 'react-native'
import React, { useLayoutEffect, useRef } from 'react'
import { StatusBar } from 'expo-status-bar'
import { useNavigation } from "@react-navigation/native"
import Button from '../components/Button'
const { width, height } = Dimensions.get('screen')
const bgs = ['#818cf8', '#6366f1', '#4f46e5', '#4338ca'];

const DATA = [
    {
        key: "3572351572",
        title: "Multi-lateral intermediate moratorium",
        description: "I'll back up the multi-byte XSS matrix, that should feed the SCSI application!",
        image: "https://picsum.photos/600"
    },
    {
        key: "3571234572",
        title: "Multi-lateral intermediate moratorium",
        description: "I'll back up the multi-byte XSS matrix, that should feed the SCSI application!",
        image: "https://picsum.photos/600"
    },
    {
        key: "3573241572",
        title: "Multi-lateral intermediate moratorium",
        description: "I'll back up the multi-byte XSS matrix, that should feed the SCSI application!",
        image: "https://picsum.photos/600"
    },
    {
        key: "3574321572",
        title: "Multi-lateral intermediate moratorium",
        description: "I'll back up the multi-byte XSS matrix, that should feed the SCSI application!",
        image: "https://picsum.photos/600"
    }

]

const Indicator = ({ scrollX }) => {
    return (
        <View style={{ position: 'absolute', bottom: 100, flexDirection: 'row' }}>
            {DATA.map((_, i) => {
                const inputRange = [(i - 1) * width, i * width, (i + 1) * width]
                const scale = scrollX.interpolate({
                    inputRange,
                    outputRange: [0.8, 1.4, 0.8],
                    extrapolate: 'clamp'
                });
                const opacity = scrollX.interpolate({
                    inputRange,
                    outputRange: [0.6, 0.9, 0.6],
                    extrapolate: 'clamp'
                });
                return <Animated.View
                    key={`indicator-${i}`}
                    style={{
                        height: 10, width: 10, borderRadius: 5, backgroundColor: '#fff',
                        opacity,
                        margin: 10,
                        transform: [{
                            scale
                        }]
                    }} />
            })}
        </View>)
}

const Backdrop = ({ scrollX }) => {
    const backgroundColor = scrollX.interpolate({
        inputRange: bgs.map((_, i) => i * width),
        outputRange: bgs.map((bg) => bg)
    });
    return <Animated.View style={[
        StyleSheet.absoluteFillObject,
        {
            backgroundColor,
        }
    ]}
    />
}

const Square = ({ scrollX }) => {
    const YOLO = Animated.modulo(
        Animated.divide(
            Animated.modulo(scrollX, width),
            new Animated.Value(width)
        ), 1
    )

    const rotate = YOLO.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: ['35deg', '35deg', '35deg']
    })
    const translateX = YOLO.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, -height, 0]
    })
    return (
        <Animated.View style={{
            width: height,
            height: height,
            backgroundColor: "#fff",
            borderRadius: 20,
            position: 'absolute',
            top: -height * 0.6,
            left: -height * 0.3,
            transform: [
                {
                    rotate
                },

            ]

        }} />

    )

}


const PresentationScreen = () => {
    const navigation = useNavigation()
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false
        })
    }, [])

    const scrollX = useRef(new Animated.Value(0)).current

    return (
        <View className="flex-1 items-center justify-center">
            {/* <StatusBar hidden /> */}
            <Backdrop scrollX={scrollX} />
            <Square scrollX={scrollX} />

            <Animated.FlatList
                data={DATA}
                keyExtractor={(item) => item.key}
                horizontal
                scrollEventThrottle={32}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                    { useNativeDriver: false }
                )}
                contentContainerStyle={{ paddingBottom: 100 }}
                showsHorizontalScrollIndicator={false}
                pagingEnabled
                renderItem={({ item }) => {
                    return (
                        <View style={{ width, alignItems: 'center', padding: 20 }}>
                            <View style={{ flex: 0.7, justifyContent: 'center' }}>
                                <Image source={{ uri: item.image }} style={{ width: width / 2, height: width / 2, resizeMode: 'contain' }} />
                            </View>
                            <View style={{ flex: 0.3 }}>
                                <Text className="font-bold text-2xl mb-5 text-white">{item.title}</Text>
                                <Text className="font-medium text-sm text-white">{item.description}</Text>
                            </View>
                        </View>)
                }}
            />
            <View className="bottom-12 flex-row space-x-2 absolute ">
                <View>
                    <Button text={'Se Connecter'} onPress={() => navigation.navigate('Login')} onlyColor />
                </View>
                <View>
                    <Button text={`Creer un compte`} onPress={() => navigation.navigate('Register')} onlyColor />
                </View>
            </View>
            <Indicator scrollX={scrollX} />


        </View>
    )
}

export default PresentationScreen