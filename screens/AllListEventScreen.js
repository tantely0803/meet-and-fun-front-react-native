import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import EventCard from '../components/Event/EventCard'
import { ArrowLeftIcon, PlusIcon } from "react-native-heroicons/outline"
import SimpleHeader from '../components/SimpleHeader'

const AllListEventScreen = (props) => {
    const { navigation, route } = props
    // useLayoutEffect(() => {
    //     navigation.setOptions({
    //         headerTitle: "Evènements",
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

    //         headerRight: () => (
    //             <View>
    //                 <TouchableOpacity style={{
    //                     marginLeft: 10
    //                 }} onPress={() => navigation.navigate('AddEvent')} activeOpacity={0.5}>
    //                     <Text>Créer</Text>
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
        <>
            <SimpleHeader hasBackButton title={'Evènements'} rightComponent={
                <View>
                    <TouchableOpacity style={{
                        marginLeft: 10
                    }} onPress={() => navigation.navigate('AddEvent')} activeOpacity={0.5}>

                        <PlusIcon color={'black'} />
                    </TouchableOpacity>
                </View >
            } />
            <ScrollView className="bg-white" showsVerticalScrollIndicator={false}>
                <View className="px-4">
                    {events && events.map((event, i) => (
                        <EventCard
                            key={i}
                            data={event}


                        />
                    ))}
                </View>


            </ScrollView>
        </>

    )
}

export default AllListEventScreen