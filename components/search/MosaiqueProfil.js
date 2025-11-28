import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import ImageView from "react-native-image-viewing";

const MosaiqueProfil = (props) => {
    const { navigation } = props
    const [profils, setProfils] = useState([
        {
            id: 1,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 1",
            firstName: "Prenom 1",
            lastName: "Nom 1",
            bio: "This a short description This a short description This a short description This a short description",
            type: "bronze",
        },
        {
            id: 2,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 2",
            firstName: "Prenom 2",
            lastName: "Nom 2",
            bio: "This a short description This a short description This a short description This a short description",
            type: "silver",
        },
        {
            id: 3,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 3",
            firstName: "Prenom 3",
            lastName: "Nom 3",
            bio: "This a short description This a short description This a short description This a short description",
            type: "bronze",
        },

        {
            id: 4,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 4",
            firstName: "Prenom 4",
            lastName: "Nom 4",
            bio: "This a short description This a short description This a short description This a short description",
            type: "bronze",
        }
    ])

    const ProfilRender = ({ data }) => (
        <TouchableOpacity className="w-1/3 h-32 object-cover pt-[1px] pl-[1px]"
            onPress={() => navigation.navigate('ProfilMember', { data })}
        >
            <Image source={{ uri: data.profileImgUrl }} className="w-full h-full " />
        </TouchableOpacity>
    )
    return (
        <ScrollView className="flex-1 bg-slate-100">
            <View className="flex-row flex-wrap">
                {profils && profils.map((p, i) => (
                    <ProfilRender index={i} key={i}
                        data={p}
                    />
                ))}
            </View>
        </ScrollView>
    )
}

export default MosaiqueProfil