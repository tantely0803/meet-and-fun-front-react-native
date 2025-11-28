import { Text, View, SafeAreaView, Image, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import React, { useLayoutEffect, useState } from 'react'
import { useNavigation } from "@react-navigation/native"
import { FilterIcon, ArrowLeftIcon, UserIcon, AdjustmentsIcon, PencilIcon, SearchCircleIcon, SearchIcon } from "react-native-heroicons/outline"
import i18n from '../i18n'
import MosaiqueProfil from '../components/search/MosaiqueProfil'
import TabView from '../components/search/TabView'
import RangeSlider, { Slider } from 'react-native-range-slider-expo';
import FilterScreen from './FilterScreen'

const SearchScreen = () => {
  const navigation = useNavigation()
  const [fromValue, setFromValue] = useState(0);
  const [toValue, setToValue] = useState(0);
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false
    })
  }, [])
  return (
    <View className="bg-white flex-1">

      <View className="flex-row py-3 items-center px-4 space-x-2 bg-white mt-10">
        {/* <View>
          <TouchableOpacity onPress={navigation.goBack} activeOpacity={0.5}>
            <ArrowLeftIcon color='black' />
          </TouchableOpacity>
        </View > */}


        <View className="flex-1">
          {/* <Text className="text-xl font-bold">Sitraka</Text> */}
          <TextInput placeholder={i18n.t('search')} keyboardType='default' className="rounded bg-gray-100 p-2" />
        </View>
        <TouchableOpacity >
          <SearchIcon color={'black'} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Filter')}>
          <FilterIcon color={'black'} />
        </TouchableOpacity>
      </View>

    

      {/* <ScrollView className='bg-gray-100' contentContainerStyle={{ paddingBottom: 100 }}>
         <View className="flex h-full bg-red-500 justify-center items-center py-4">
          <Text>SearchScreen</Text>

        </View> 


      </ScrollView> */}
      <TabView />
    </View>
  )
}

export default SearchScreen
