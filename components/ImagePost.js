import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { XIcon } from 'react-native-heroicons/outline'

const ImagePost = (props) => {
  const{uri, setImage}= props
  return (
    <View className="p-4 bg-slate-200 w-full">
        <View className="relative">
          <Image source={{uri:uri}} className="w-20 object-fit h-20 max-h-20" />

          <TouchableOpacity onPress={()=>setImage(null)}  className="absolute z-10 -top-3 -left-2 p-1 bg-white rounded-full ">
                <XIcon size={15} color='red' />
            </TouchableOpacity>

          </View>


    </View>
  )
}

export default ImagePost