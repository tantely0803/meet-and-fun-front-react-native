import { View, Text } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import SimpleHeader from '../components/SimpleHeader'
import i18n from '../i18n'
import abbreviateNumber from '../numberFormater'
const MyStatisticScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,

        })
    }, [])


    const [stat, setStat] = useState({
        likes: 200000,
        visit: 1500,
    })
    return (
        <>
            <SimpleHeader hasBackButton title={i18n.t('statistics')} />
            <View className="flex-1 bg-slate-100">

                <View className="h-1/2 flex items-center justify-center p-4">
                    <Text className="text-5xl text-slate-800 font-bold">{abbreviateNumber(stat.likes)}</Text>
                    <Text className="text-3xl font-bold">{i18n.t('like')}</Text>

                </View>
                <View className="h-1/2  flex items-center justify-center p-4">
                    <Text className="text-5xl text-slate-800 font-bold">{abbreviateNumber(stat.visit)}</Text>
                    <Text className="text-3xl font-bold">{i18n.t('view')}</Text>

                </View>

            </View>


        </>
    )
}

export default MyStatisticScreen