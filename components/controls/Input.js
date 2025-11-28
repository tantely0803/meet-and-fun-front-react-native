import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { EyeIcon, EyeOffIcon } from "react-native-heroicons/solid"

const Input = (props) => {

  const { label, name, value, error = null, onChange, type, placeholder } = props
  const [seePassword, setSeePassword] = useState(true);


  if (type == 'password') {
    return (
      <View>
        {/* <Text className={`${error ? 'text-red-500' : 'text-slate-800'} `}>{label}</Text> */}
        <Text className="text-gray-600">{label}</Text>
        <View className="flex-row relative">
          <TextInput
            value={value}
            placeholder={placeholder}
            onChangeText={onChange} type={type}
            secureTextEntry={seePassword}
            className={`py-2 border-b-2 flex-1 ${error ? 'border-b-red-500' : 'border-b-black'} `}
          />
          {/* <TouchableOpacity onPress={()=>setSeePassword(!seePassword)}>
      {seePassword ? ( <EyeIcon color='gray' />) : ( <EyeOffIcon color='gray' />)}

      </TouchableOpacity> */}

        </View>

        {error && <Text className="text-xs text-red-500 ">{error}</Text>}
      </View>
    )
  }

  return (
    <View>
      <Text className="text-gray-600">{label}</Text>
      <TextInput
        value={value}
        placeholder={placeholder}
        onChangeText={onChange} type={type}
        className={`py-2 w-100 border-b-2 ${error ? 'border-b-red-500' : 'border-b-black'} `}
        keyboardType={type === "number" ? 'numeric' : type === 'phone' ? 'phone-pad' : 'default'}
      />
      {error && <Text className="text-xs text-red-500 ">{error}</Text>}
    </View>
  )
}

export default Input
