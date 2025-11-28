import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { ArrowRightIcon } from 'react-native-heroicons/outline'
import PartnerCard from './PartnerCard'
import { useNavigation } from '@react-navigation/native'
const PartnerRow = (props) => {
    const { title, description, featuredCategory } = props
    const navigation = useNavigation()
    const [partners, setPartners] = useState([
        {
            id: 1,
            profileImgUrl: "https://picsum.photos/500",
            username: "member1gold",
            firstName: "Prenom 1",
            lastName: "Nom 1",
            bio: "This a short description This a short description This a short description This a short description",
            type: "gold",
            age: 25,
            sexe: "M"

        },
        {
            id: 2,
            profileImgUrl: "https://picsum.photos/500",
            username: "member2gold",
            firstName: "Prenom 2",
            lastName: "Nom 2",
            bio: "This a short description This a short description This a short description This a short description",
            type: "gold",
            age: 25,
            sexe: "M"

        },
        {
            id: 3,
            profileImgUrl: "https://picsum.photos/500",
            username: "member3gold",
            firstName: "Prenom 3",
            lastName: "Nom 3",
            bio: "This a short description This a short description This a short description This a short description",
            type: "gold",
            age: 25,
            sexe: "M"

        }
    ])
    return (
        <View>
            <View className="mt-4 flex-row items-center justify-between px-4">
                <Text className="font-bold text-lg">{title}</Text>
                {/* Go to  PartnerList */}
                <TouchableOpacity onPress={() => navigation.navigate('PartnerList')}>
                    <ArrowRightIcon color='gray' />
                </TouchableOpacity>

            </View>

            <Text className="text-xs text-gray-500 px-4">{description}</Text>
            <ScrollView horizontal contentContainerStyle={{
                paddingHorizontal: 15
            }}
                showsHorizontalScrollIndicator={false}
                className="pt-2"
            >
                {partners && partners.map(p => (
                    <PartnerCard
                        key={p.id}
                        id={p.id}
                        data={p} />
                ))}

            </ScrollView>
        </View>
    )
}

export default PartnerRow