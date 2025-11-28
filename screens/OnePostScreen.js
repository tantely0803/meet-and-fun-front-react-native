import { View, Text } from 'react-native'
import React, { useLayoutEffect } from 'react'
import PostCard from '../components/Post/PostCard'
import { useNavigation, useRoute } from '@react-navigation/native'
import SimpleHeader from '../components/SimpleHeader'

const OnePostScreen = () => {
    const navigation = useNavigation()
    const { params: {
        data
    }, } = useRoute();
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,

        })
    }, [])
    return (
        <View>
            <SimpleHeader hasBackButton />
            <PostCard data={data} />
        </View>
    )
}

export default OnePostScreen