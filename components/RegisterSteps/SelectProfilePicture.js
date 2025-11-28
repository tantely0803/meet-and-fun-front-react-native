import { View, Text, Image, TouchableOpacity } from 'react-native'
import * as React from 'react'
import * as ImagePicker from "expo-image-picker";
import { ArrowLeftIcon, PencilIcon, UserCircleIcon } from "react-native-heroicons/outline"
import Button from '../Button';
import i18n from '../../i18n';
const SelectProfilePicture = (props) => {
    const { navigation } = props
    const [image, setImage] = React.useState('https://enappd.com/static/images/avatar.png');

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [3, 3],
            quality: 1,
        });
        setImage(result.uri)

    };

    const handleSubmit = async () => {
        try {
            console.log(image)
        } catch (error) {


        }
    }
    return (
        <>
            <View className="flex relative items-center ">
                <View>
                    <Image source={{
                        uri: image && image
                    }}
                        className='h-[200px] w-[200px]  bg-gray-300 p-4 rounded-full'

                    />
                    <TouchableOpacity
                        onPress={pickImage}
                        className="bg-white border-2 border-slate-200 absolute rounded-full p-1 right-0">
                        <PencilIcon name="arrowleft" size={24} color="black" />
                    </TouchableOpacity>

                </View>
            </View>

            <View>
                <Button text={i18n.t('next')} onPress={() => handleSubmit()} onlyBorder />
                <Button text={i18n.t('next')} onPress={() => navigation.navigate('RegisterLocation')} onlyBorder />
            </View>
        </>
    )
}

export default SelectProfilePicture