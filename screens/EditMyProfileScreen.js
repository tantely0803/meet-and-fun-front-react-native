import { View, Text, SafeAreaView, TouchableOpacity, Image, ScrollView } from 'react-native'
import React, { useLayoutEffect } from 'react'
import SimpleHeader from '../components/SimpleHeader'
import KeyboardScrollView from '../components/KeyboardScrollView'
import {
    ArrowLeftIcon,
    PencilIcon, CameraIcon,
    BellIcon, UserGroupIcon,
    NewspaperIcon, CalendarIcon, SearchIcon, FlagIcon, ChatIcon, VideoCameraIcon, PhotographIcon
} from "react-native-heroicons/solid"
import * as ImagePicker from "expo-image-picker";
import Button from '../components/Button'
import InfoPersoForm from '../components/RegisterSteps/InfoPersoForm'
import i18n from '../i18n'
import { useForm } from '../components/useForm'
import Controls from '../components/controls/Controls'
const initialValues = {
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
    gender: "",
}
const EditMyProfileScreen = (props) => {
    const { navigation } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false
        });
    }, [navigation]);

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

    const validate = (fieldValues = values) => {
        let temp = { ...errors };
        if ('firstName' in fieldValues)
            temp.firstName = fieldValues.firstName ? null : i18n.t('error.requiredField')
        if ('lastName' in fieldValues)
            temp.lastName = fieldValues.lastName ? null : i18n.t('error.requiredField')
        if ("phone" in fieldValues)
            temp.phone = (fieldValues.phone).length > 9 ? null : i18n.t('error.requiredField');
        if ("age" in fieldValues)
            temp.age = fieldValues.age ? null : i18n.t('error.requiredField');
        if ('gender' in fieldValues)
            temp.gender = fieldValues.gender ? null : i18n.t('error.requiredField')
        setErrors({
            ...temp,
        });
        if (fieldValues == values) return Object.values(temp).every((x) => x == null);
    };

    const { values, setValues, errors, setErrors, resetForm, handleInputChange } =
        useForm(initialValues, true, validate);

    const formInfoPerso = [
        {
            name: 'firstName',
            type: 'text',
            label: i18n.t('firstName'),
            placeholder: 'John',
            password: false,
        },
        {
            name: 'lastName',
            type: 'text',
            label: i18n.t('lastName'),
            placeholder: 'Doe',
            password: false,
        },
        {
            name: 'phone',
            type: 'phone',
            label: i18n.t('phone'),
            placeholder: '+23058000000',
            password: false,
        },
        {
            name: "age",
            type: "number",
            label: i18n.t('age'),
            placeholder: '25',
            password: false,
        },
    ];


    const handleSubmit = async () => {

        if (validate()) {
            try {

            } catch (error) {

                //setAlertMsg(error.response.data.msg)
                //dispacth(addAlert(errorMsg))
            }

        }
    }
    return (
        <View className="flex-1 bg-white">
            <SimpleHeader title={'username'} hasBackButton />
            <KeyboardScrollView>
                <View className="px-4 flex items-center">
                    <View className="flex relative items-center mt-10 gap-y-2">
                        <View>
                            <Image source={{
                                uri: 'https://enappd.com/static/images/avatar.png'
                            }}
                                className='h-[100px] w-[100px]  bg-gray-300 p-4 rounded-full'

                            />
                            <TouchableOpacity
                                onPress={pickImage}
                                className="bg-white border-2 border-slate-200 absolute rounded-full p-1 right-0">
                                <CameraIcon name="arrowleft" size={24} color="black" />
                            </TouchableOpacity>

                        </View>

                        <Text className="font-semibold text-lg">Username</Text>
                    </View>


                    <View className="w-[300px] space-y-5 mt-10">
                        {formInfoPerso.map((item, i) => (
                            <View key={i}>
                                <Controls.Input
                                    label={item.label}
                                    value={values[item.name]}
                                    onChange={(text) => handleInputChange(item.name, text)}
                                    name={item.name}
                                    type={item.type}
                                    placeholder={item.placeholder}
                                    error={errors[item.name]}
                                />
                            </View>
                        ))}

                    </View>
                </View>
            </KeyboardScrollView>

            <View className="absolute border-t-2 border-t-slate-300 inset-x-0 bottom-0 h-20 px-4 mb-4 mx-auto">
                <Button text="Sauvegarder" onPress={pickImage} />
            </View>
        </View>
    )
}

export default EditMyProfileScreen