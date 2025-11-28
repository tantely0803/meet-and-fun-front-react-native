import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { UserIcon, UserCircleIcon } from "react-native-heroicons/outline"
import { useNavigation } from '@react-navigation/native'
const Header = (props) => {
    const navigation = useNavigation()

    const userConnectedDetails =
    {
        id: 1,
        profileImgUrl: "https://picsum.photos/500",
        username: "sitraka",
        firstName: "Sitraka ",
        lastName: "Andrianarisoa",
        bio: "This a short description This a short description This a short description This a short description",
        type: "bronze",
    }

    return (
        <>
            <View className="flex-row pb-3 pt-12 items-center mx-4 space-x-2">
                <Image source={{
                    uri: "https://links.papareact.com/wru"
                }}
                    className='h-7 w-7  bg-gray-300 p-4 rounded-full'

                />
                <View className="flex-1">
                    <Text className="text-xl font-bold">Pseudo</Text>

                </View>
                {/* <TouchableOpacity onPress={() => navigation.navigate('ProfilMember',
                    {
                        username: userConnectedDetails.username,
                        imgUrl: userConnectedDetails.profileImgUrl,
                        firstName: userConnectedDetails.firstName,
                        lastName: userConnectedDetails.lastName,
                        type: userConnectedDetails.type
                    }
                )} >
                    <UserIcon color='gray' />
                </TouchableOpacity> */}

                <TouchableOpacity onPress={() => navigation.navigate('MyProfil',
                    {
                        username: userConnectedDetails.username,
                        imgUrl: userConnectedDetails.profileImgUrl,
                        firstName: userConnectedDetails.firstName,
                        lastName: userConnectedDetails.lastName,
                        type: userConnectedDetails.type
                    }
                )} >
                    <UserCircleIcon color='black' />
                </TouchableOpacity>
            </View>
        </>
    )
}

export default Header