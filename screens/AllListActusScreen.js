import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import PostCard from '../components/Post/PostCard'
import { ArrowLeftIcon } from "react-native-heroicons/outline"
import SimpleHeader from '../components/SimpleHeader'

const AllListActusScreen = (props) => {
    const { navigation, route } = props
    // useLayoutEffect(() => {
    //     navigation.setOptions({
    //         headerTitle: "Fil d'actualités",

    //         headerBackTitleVisible: false,
    //         headerLeft: () => (
    //             <View>
    //                 <TouchableOpacity style={{
    //                     marginLeft: 10
    //                 }} onPress={() => navigation.goBack()} activeOpacity={0.5}>
    //                     <ArrowLeftIcon color="black" />
    //                 </TouchableOpacity>
    //             </View >
    //         ),

    //     });
    // }, []);
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,
        });
    }, []);
    const [posts, setPosts] = useState([
        {
            id: 1,
            user: {
                id: 1,
                username: 'username',
                profileImgUrl: "https://picsum.photos/500",
            },
            img: "",
            video: "",
            text: "Lorsque le membre appui sur un Partenaire alors cela va ouvrir le fil d’actualité des posts du Partenaire  Si on entre dans la page « Liste de tous les partenaires » alors un filtre existe pour filtrer les partenaires par activités : Restaurant, Banque, Night-club, ….",
            likes: 125,
            createdAt: "2022-07-28 22:46:58"
        },
        {
            id: 2,
            user: {
                id: 1,
                username: 'username',
                profileImgUrl: "https://picsum.photos/500",
            },
            img: "https://picsum.photos/500",
            video: "",
            text: "Lorsque le membre appui sur un Partenaire alors cela va ouvrir le fil d’actualité des posts du Partenaire  Si on entre dans la page « Liste de tous les partenaires » alors un filtre existe pour filtrer les partenaires par activités : Restaurant, Banque, Night-club, ….",
            likes: 1000,
            createdAt: "2022-07-28 22:46:58"
        },
        {
            id: 3,
            user: {
                id: 1,
                username: 'username',
                profileImgUrl: "https://picsum.photos/500",
            },
            img: "",
            video: "https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4",
            text: " partenaires par activités : Restaurant, Banque, Night-club",
            likes: 1000,
            createdAt: "2022-07-28 22:46:58"
        }
        ,
        {
            id: 4,
            user: {
                id: 1,
                username: 'username',
                profileImgUrl: "https://picsum.photos/500",
            },
            img: "https://picsum.photos/500",
            video: "",
            text: "Lorsque le membre appui sur un Partenaire alors cela va ouvrir le fil d’actualité des posts du Partenaire  Si on entre dans la page « Liste de tous les partenaires » alors un filtre existe pour filtrer les partenaires par activités : Restaurant, Banque, Night-club, ….",
            likes: 1000,
            createdAt: "2022-07-28 22:46:58"
        },
        {
            id: 5,
            user: {
                id: 1,
                username: 'username',
                profileImgUrl: "https://picsum.photos/500",
            },
            img: "",
            video: "https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4",
            text: " partenaires par activités : Restaurant, Banque, Night-club",
            likes: 1000,
            createdAt: "2022-07-28 22:46:58"
        }
    ])

    return (
        <>
            <SimpleHeader title="Fil d' actualités" hasBackButton />
            <ScrollView showsVerticalScrollIndicator={false}>

                {posts && posts.map((p, i) => (
                    <PostCard
                        key={i}
                        data={p}

                    />
                ))}

            </ScrollView>
        </>
    )
}

export default AllListActusScreen