import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { ArrowRightIcon } from 'react-native-heroicons/outline'
import EventHorizontalCard from './EventHorizontalCard'
import { useNavigation } from '@react-navigation/native'

const EventRow = (props) => {
    const { title, description, featuredCategory } = props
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
        <View>
            <View className="mt-4 flex-row items-center justify-between px-4">
                <Text className="font-bold text-lg">{title}</Text>

                <TouchableOpacity onPress={() => navigation.navigate('AllListEvent')}>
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
                {events && events.map(e => (
                    <EventHorizontalCard
                        key={e.id}
                        data={e}
                    />
                ))}

            </ScrollView>
        </View>
    )
}

export default EventRow