import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native'
import React, { useState, useLayoutEffect, useEffect } from 'react'
import KeyboardScrollView from '../components/KeyboardScrollView'
import PartnerCardVertical from '../components/Partner/PartnerCardVertical'
import { ArrowLeftIcon, FilterIcon } from "react-native-heroicons/solid";
import i18n from '../i18n'
import SimpleHeader from '../components/SimpleHeader';
const PartnerListScreen = (props) => {
  const { navigation } = props
  const [partners, setPartners] = useState([
    {
      id: 1,
      profileImgUrl: "https://picsum.photos/500",
      username: "member1gold",
      firstName: "Prenom 1",
      lastName: "Nom 1",
      bio: "This a short description This a short description This a short description This a short description",
      type: "gold",
      age: 25,
      sexe: "M"

    },
    {
      id: 2,
      profileImgUrl: "https://picsum.photos/500",
      username: "member2gold",
      firstName: "Prenom 2",
      lastName: "Nom 2",
      bio: "This a short description This a short description This a short description This a short description",
      type: "gold",
      age: 25,
      sexe: "M"

    },
    {
      id: 3,
      profileImgUrl: "https://picsum.photos/500",
      username: "member3gold",
      firstName: "Prenom 3",
      lastName: "Nom 3",
      bio: "This a short description This a short description This a short description This a short description",
      type: "gold",
      age: 25,
      sexe: "M"

    }
  ])


  const [filterPartner, setFilterPartner] = useState()

  useLayoutEffect(() => {
    navigation.setOptions({
      title: i18n.t('partnerList'), //get member username from rout props
      headerBackTitleVisible: false,
      headerShown: false,
    });
  }, []);

  useEffect(() => {
    //filterPartner && partners.filter(p =>)
  }, [filterPartner])
  return (
    <>
      <SimpleHeader hasBackButton title="Partenaires" />
      <View className="px-4 py-2 bg-white flex-row items-center gap-x-2">
        <TextInput numberOfLines={1} className="bg-slate-300 p-2 flex-1" placeholder='Filter ...' value={filterPartner || ''} onChangeText={(text) => setFilterPartner(text)} />
        <TouchableOpacity
          onPress={() => navigation.goBack()} activeOpacity={0.5}>
          <FilterIcon color="gray" />
        </TouchableOpacity>
      </View>


      <ScrollView className="flex-1 bg-slate-300">
        {partners && partners.map(p => (
          <PartnerCardVertical id={p.id} data={p} />
        ))}
      </ScrollView>
    </>

  )
}

export default PartnerListScreen