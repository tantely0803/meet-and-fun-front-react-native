import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import MemberCard from './MemberCard'
import i18n from "../../i18n";
import { useNavigation } from '@react-navigation/native'
const Members = () => {
    const navigation = useNavigation()
    const [members, setMembers] = useState([
        {
            id: 1,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 1",
            firstName: "Prenom 1",
            lastName: "Nom 1",
            bio: "This a short description This a short description This a short description This a short description",
            type: "bronze",
            age: 23,
            sexe: "M"
        },
        {
            id: 2,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 2",
            firstName: "Prenom 2",
            lastName: "Nom 2",
            bio: "This a short description This a short description This a short description This a short description",
            type: "silver",
            age: 24,
            sexe: "F"
        },
        {
            id: 3,
            profileImgUrl: "https://picsum.photos/500",
            username: "member 3",
            firstName: "Prenom 3",
            lastName: "Nom 3",
            bio: "This a short description This a short description This a short description This a short description",
            type: "bronze",
            age: 25,
            sexe: "M"
        }
    ])
    return (
        <>
            <TouchableOpacity className="px-4 " onPress={() => navigation.navigate('Search')} >
                <Text className="font-semibold text-indigo-700">{i18n.t('search')}</Text>
            </TouchableOpacity>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingHorizontal: 15,
                    paddingTop: 10
                }}>

                {members && members.map(p => (
                    <MemberCard
                        key={p.id}
                        id={p.id}
                        data={p}
                    />
                ))}
            </ScrollView>
        </>
    )
}

export default Members