import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import EventCard from '../components/Event/EventCard'
const MemberListEventsScreen = () => {

    const navigation = useNavigation()
    const [events, setEvents] = useState([
        {
            id: 1,
            imgUrl: "https://picsum.photos/500",
            title: "Event 1",
            short_description: "This a short description This a short description This a short description This a short description",
            address: "123 Soleil",
            startDate: "11/04/2022",
            likes: "2000"
        },
        {
            id: 2,
            imgUrl: "https://picsum.photos/500",
            title: "Event 2",
            short_description: "This a short description This a short description This a short description This a short description",
            address: "123 Soleil",
            startDate: "11/04/2022",
            likes: "1000"
        },
        {
            id: 3,
            imgUrl: "https://picsum.photos/500",
            title: "Event 3",
            short_description: "This a short description This a short description This a short description This a short description",
            address: "123 Soleil",
            startDate: "11/04/2022",
            likes: "500"
        }
    ])
    return (
        <ScrollView className="bg-white" showsVerticalScrollIndicator={false}>
            <View className="px-4 mt-2">
                {events && events.map((event, i) => (
                    <EventCard
                        key={i}
                        data={event}

                    />
                ))}
            </View>
        </ScrollView>
    )
}

export default MemberListEventsScreen