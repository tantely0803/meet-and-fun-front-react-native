import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
const MemberCard = (props) => {
    const {data } = props
    const navigation = useNavigation()
    return (
        <TouchableOpacity
            className="relative mr-2"
            onPress={() => navigation.navigate('ProfilMember', { data })} //pass username as params for member profile
        >
            {/* 160px x 112 */}
            <Image source={{
                uri: data.profileImgUrl
            }}
                className="h-40 w-28 rounded "
            />
            <Text className='absolute bottom-1 left-1 text-white font-bold'>{data.username}</Text>

        </TouchableOpacity>

    )
}

export default MemberCard