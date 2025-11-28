import { View, Text, Image } from 'react-native'
import React from 'react'

const BannerAdd = (props) => {
    const { imgUrl, title } = props
    return (
        <View className="relative m-4">

            <Image source={{
                uri: imgUrl
            }}
                className="max-w-md h-32 w-full rounded "
            />
            <Text className='absolute bottom-1 right-1 text-white font-light'>{title}</Text>

        </View>

    )
}

export default BannerAdd
