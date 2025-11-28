import { Animated, Text, TouchableOpacity, View, Image } from 'react-native';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';


import PresentationScreen from '../screens/PresentationScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import RegisterPersonalnfoScreen from '../screens/RegisterPersonalnfoScreen';
import RegisterSelectProfileScreen from '../screens/RegisterSelectProfileScreen';
import RegisterLocationScreen from '../screens/RegisterLocationScreen';
import RegisterAboutYouScreen from '../screens/RegisterAboutYouScreen';
import RegisterInfoPatnerScreen from '../screens/RegisterInfoPatnerScreen';
import AfterPartnerRegisterScreen from '../screens/AfterPartnerRegisterScreen';
import ExprimerScreen from '../screens/ExprimerScreen';
import ProfilMemberScreen from '../screens/ProfilMemberScreen';
import PartnerListScreen from '../screens/PartnerListScreen';
import VideoPlayerScreen from '../screens/VideoPlayerScreen';
import AllListActusScreen from '../screens/AllListActusScreen';
import AllListEventScreen from '../screens/AllListEventScreen';
import EventScreen from '../screens/EventScreen';
import ConversationScreen from '../screens/ConversationScreen';
import MessageScreen from '../screens/MessageScreen';
import SearchScreen from '../screens/SearchScreen';
import { HomeIcon, BellIcon, SearchIcon, ChatIcon, UserCircleIcon } from "react-native-heroicons/solid"
import NotificationScreen from '../screens/NotificationScreen';
import MyProfilScreen from '../screens/MyProfilScreen';
import AllGroupListScreen from '../screens/AllGroupListScreen';
import FilterScreen from '../screens/FilterScreen';
import AddEventScreen from '../screens/AddEventScreen';
import EditMyProfileScreen from '../screens/EditMyProfileScreen';
import MyPostScreen from '../screens/MyPostScreen';
import MyVideoListScreen from '../screens/MyVideoListScreen';
import MyPhotoListScreen from '../screens/MyPhotoListScreen';
import MyStatisticScreen from '../screens/MyStatisticScreen';
import OnePostScreen from '../screens/OnePostScreen';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


// for screen with bottom navigation
// const withBottomTabs = () => {
//     return (<Tab.Navigator>

//     </Tab.Navigator>)
// }

// function MemberScreenTab(props) {
//     const { route } = props
//     return (
//         <>
//             <View className="h-20 bg-red-500">
//                 <Image source={{ uri: route.params.imgUrl }} className="h-10 w-10 object-cover" />
//                 <Text>{route.params.username}</Text>
//             </View>

//             <TabTop.Navigator
//                 initialRouteName='ActusMember'
//                 screenOptions={{
//                     tabBarActiveTintColor: '#4f46e5',
//                     tabBarInactiveTintColor: '#95a5a6',
//                     tabBarStyle: {
//                         // paddingVertical: Platform.OS === 'ios' ? 0 : 0,
//                         backgroundColor: '#fff'
//                     },
//                     title: "test"
//                 }}

//             >
//                 <Tab.Screen options={{ tabBarLabel: "Actus" }} name="ActusMember" component={MemberListPostScreens} />
//                 <Tab.Screen options={{ tabBarLabel: "Photo" }} name="MemberListPhoto" component={MemberListPhotoScreen} />
//                 <Tab.Screen options={{ tabBarLabel: "Video" }} name="MemberListVideo" component={MemberListVideoScreen} />
//                 {/* <Tab.Screen name="Settings" component={SettingsScreen} /> */}
//             </TabTop.Navigator>
//         </>
//     );
// }

function HomeTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarShowLabel: false,
                tabBarActiveTintColor: '#4f46e5'
            }}>
            <Tab.Screen options={{ tabBarIcon: HomeIcon }} name="Home" component={HomeScreen} />
            <Tab.Screen options={{ tabBarIcon: BellIcon }} name="Notification" component={NotificationScreen} />
            <Tab.Screen options={{ tabBarIcon: SearchIcon }} name="Search" component={SearchScreen} />
            <Tab.Screen options={{ tabBarIcon: ChatIcon }} name="Conversation" component={ConversationScreen} />
            <Tab.Screen options={{ tabBarIcon: UserCircleIcon }} name="MyProfil" component={MyProfilScreen} />
        </Tab.Navigator>
    );
}

export default AppNavigator = () => {

    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Group>
                    <Stack.Group>
                        <Stack.Screen name='Presentation' component={PresentationScreen} />
                        <Stack.Screen name='Login' component={LoginScreen} />

                        {/* Register */}
                        <Stack.Screen name='Register' component={RegisterScreen} />
                        <Stack.Screen name='RegisterInfo' component={RegisterPersonalnfoScreen} />
                        <Stack.Screen name='RegisterInfoPartner' component={RegisterInfoPatnerScreen} />
                        <Stack.Screen name='AfterPatnerRegister' component={AfterPartnerRegisterScreen} />
                        <Stack.Screen name='RegisterSelectProfile' component={RegisterSelectProfileScreen} />
                        <Stack.Screen name='RegisterLocation' component={RegisterLocationScreen} />
                        <Stack.Screen name='RegisteAboutYou' component={RegisterAboutYouScreen} />

                        {/* main */}
                        <Stack.Screen options={{ headerShown: false }} name='Main' component={HomeTabs} />
                        {/* Members */}
                        <Stack.Screen name='ProfilMember' component={ProfilMemberScreen} />
                        <Stack.Screen name='VideoPlayer' component={VideoPlayerScreen} />


                        {/* Partenaire */}
                        <Stack.Screen name="PartnerList" component={PartnerListScreen} />

                        {/* LISTS  */}
                        {/* FEED  */}
                        <Stack.Screen name="AllListActus" component={AllListActusScreen} />
                        {/* Event  */}
                        <Stack.Screen name="AllListEvent" component={AllListEventScreen} />
                        <Stack.Screen name="OneEvent" component={EventScreen} />

                        {/* Chat  */}
                        <Stack.Screen name="Message" component={MessageScreen} />

                        {/* Chat  */}
                        {/* <Stack.Screen name="MyProfil" component={MyProfilScreen} /> */}

                        {/* Group  */}
                        <Stack.Screen name="MyGroupList" component={AllGroupListScreen} />
                        {/* Edit profile  */}
                        <Stack.Screen name="EditProfile" component={EditMyProfileScreen} />
                        {/* Menu user connected  */}
                        <Stack.Screen name="MyPost" component={MyPostScreen} />

                        <Stack.Screen name="MyVideoList" component={MyVideoListScreen} />
                        <Stack.Screen name="MyPhotoList" component={MyPhotoListScreen} />
                        <Stack.Screen name="MyStatistic" component={MyStatisticScreen} />

                        <Stack.Screen name="OnePost" component={OnePostScreen} />
                    </Stack.Group>
                    <Stack.Group screenOptions={{ presentation: 'modal' }}>
                        <Stack.Screen name="Exprimer" component={ExprimerScreen} />
                        <Stack.Screen name="Filter" component={FilterScreen} />
                        <Stack.Screen name="AddEvent" component={AddEventScreen} />
                    </Stack.Group>
                </Stack.Group>

            </Stack.Navigator>

        </NavigationContainer>
    )
}