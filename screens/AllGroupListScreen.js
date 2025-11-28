import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import PostCard from '../components/Post/PostCard'
import { ArrowLeftIcon } from "react-native-heroicons/solid"
import i18n from '../i18n'
import SimpleHeader from '../components/SimpleHeader'
const AllGroupListScreen = (props) => {
    const { navigation, route } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,
        });
    }, []);
    const [group, setGroups] = useState([
        {
            id: 1,
            name: "group 1",
            createdAt: "2022-07-28 22:46:58"
        },
        {
            id: 2,
            name: "group 2",
            createdAt: "2022-07-28 22:46:58"
        }
    ])

    return (
        <>
            <SimpleHeader title="Liste des groupes" hasBackButton />
            <ScrollView showsVerticalScrollIndicator={false}>

                {group && group.map((g, i) => (
                    <TouchableOpacity key={i} className="divide-x-8 bg-white p-2">
                        <Text>{g.name}</Text>
                    </TouchableOpacity>
                ))}

            </ScrollView>
        </>
    )
}

export default AllGroupListScreen