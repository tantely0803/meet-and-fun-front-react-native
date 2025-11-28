import { ScrollView, View, TouchableOpacity, Image, SafeAreaView } from 'react-native'
import React, { useLayoutEffect, useState } from 'react'
import { ArrowLeftIcon, CheckCircleIcon } from "react-native-heroicons/solid";
import i18n from '../i18n';
import { useNavigation } from '@react-navigation/native'
import PostCard from '../components/Post/PostCard';
import KeyboardScrollView from '../components/KeyboardScrollView';
const MemberListPostScreens = (props) => {
    const navigation = useNavigation()
    const { route } = props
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
        <ScrollView showsVerticalScrollIndicator={false} >
            <View>
                {posts && posts.map((p, i) => (
                    <PostCard
                        key={i}
                        data={p}
                      
                    />
                ))}
            </View>
        </ScrollView>
    )

}

export default MemberListPostScreens