import { View, Text, Dimensions, ScrollView } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MemberListPostScreens from '../../screens/MemberListPostScreens';
import MemberListPhotoScreen from '../../screens/MemberListPhotoScreen';
import MemberListVideoScreen from '../../screens/MemberListVideoScreen';
import { VideoCameraIcon, PhotographIcon, NewspaperIcon, CalendarIcon } from 'react-native-heroicons/outline'
import MemberListEventsScreen from '../../screens/MemberListEventsScreen';
const { width, height } = Dimensions.get('screen')
const BottomTabView = () => {

    const Tab = createMaterialTopTabNavigator();
    return (

        <Tab.Navigator
            initialRouteName='ActusMember'
            screenOptions={({ route }) => ({
                lazy: true,
                tabBarActiveTintColor: '#4f46e5',
                tabBarInactiveTintColor: '#95a5a6',
                tabBarStyle: {
                    paddingVertical: Platform.OS === 'ios' ? 0 : 0,
                    backgroundColor: '#fff'
                },

                tabBarShowLabel: false,
                tabBarIcon: ({ focused, colour }) => {
                    if (route.name == "ActusMember") {
                        return <NewspaperIcon />
                    } else if (route.name == "MemberListPhoto") {
                        return <PhotographIcon />
                    } else if (route.name == "MemberListVideo") {
                        return <VideoCameraIcon />
                    } else if (route.name == "MemberListEvents") {
                        return <CalendarIcon />
                    }
                }
            })
            }
        >
            <Tab.Screen name="ActusMember" options={{ tabBarLabel: 'Home' }} component={MemberListPostScreens} />
            <Tab.Screen name="MemberListPhoto" options={{ tabBarLabel: 'Home' }} component={MemberListPhotoScreen} />
            <Tab.Screen name="MemberListVideo" options={{ tabBarLabel: 'Home' }} component={MemberListVideoScreen} />
            <Tab.Screen name="MemberListEvents" options={{ tabBarLabel: 'Home' }} component={MemberListEventsScreen} />
            {/* <Tab.Screen name="Settings" component={SettingsScreen} /> */}
        </Tab.Navigator >


    )


}

export default BottomTabView