import { View, Text, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native'
import React, { useLayoutEffect } from 'react'
import Header from '../components/Header'
import { PencilIcon, CalendarIcon } from "react-native-heroicons/outline"
import BannerAdd from '../components/BannerAdd'
import Members from '../components/Members'
import PartnerRow from '../components/Partner/PartnerRow'
import EventRow from '../components/Event/EventRow'
import PostRow from '../components/Post/PostRow'


const HomeScreen = (props) => {
  const { navigation } = props
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false
    });
  }, [navigation]);
  return (
    <View className="flex-1 bg-white">
      <Header />
      <View className="flex-row items-center space-x-2 pb-2 mx-4">

        <View className="flex-row items-center gap-x-2">
          <TouchableOpacity className="flex-row items-center space-x-2 flex-1 rounded bg-gray-200 p-3" onPress={() => navigation.navigate('Exprimer')}>
            <PencilIcon color='black' size={20} />
            <Text className="text-gray-400">Exprimez-vous</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('AllListEvent')}>
            <CalendarIcon color='#4f46e5' size={30} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className='bg-slate-100' >
        <BannerAdd imgUrl='https://picsum.photos/500' />
        <Members />
        <PostRow title="Fil d'actualités" featuredCategory="featured" />
        <EventRow title="Evènements" featuredCategory="featured" />
        <PartnerRow title="Partenaires" featuredCategory="featured" />
        <BannerAdd imgUrl='https://picsum.photos/500' />
      </ScrollView>

    </View>
  )
}

export default HomeScreen