import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { ArrowRightIcon } from 'react-native-heroicons/outline'
import PostHorizontalCard from './PostHorizontalCard'
import PostCard from './PostCard'
import { useNavigation } from '@react-navigation/native'
import ReactionBox from '../reactions/ReactionBox'
const PostRow = (props) => {
    const { title, description, featuredCategory } = props
    const navigation = useNavigation()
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
        <View>
            <View className="mt-4 flex-row items-center justify-between px-4">
                <Text className="font-bold text-lg">{title}</Text>
                {/* Go to  PartnerList */}
                <TouchableOpacity onPress={() => navigation.navigate('AllListActus')}>
                    <ArrowRightIcon color='gray' />
                </TouchableOpacity>

            </View>

            <Text className="text-xs text-gray-500 px-4">{description}</Text>
            {/* <View>

                <ReactionBox />
            </View> */}
            <ScrollView horizontal contentContainerStyle={{
                paddingHorizontal: 15
            }}
                showsHorizontalScrollIndicator={false}
                className="pt-2"
            >
                {posts && posts.map((p, i) => (

                    <PostHorizontalCard key={i} data={p} />


                ))}

            </ScrollView>
        </View>
    )
}

export default PostRow