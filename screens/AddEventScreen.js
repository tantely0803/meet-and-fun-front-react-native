import { View, Text, TouchableOpacity, Image, Platform } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import * as ImagePicker from "expo-image-picker";
import Button from "../components/Button";
import {
    PhotographIcon,
    VideoCameraIcon,
    PencilIcon,
} from "react-native-heroicons/outline";
import { useNavigation } from "@react-navigation/native"
import { XIcon } from "react-native-heroicons/outline"
import i18n from '../i18n';
import KeyboardScrollView from "../components/KeyboardScrollView";
import Controls from '../components/controls/Controls';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
const AddEventScreen = (props) => {
    const navigation = useNavigation()
    const [values, setValues] = useState(null);
    const [image, setImage] = useState(null);

    useLayoutEffect(() => {
        navigation.setOptions({
            title: "",
            headerLeft: () => (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <XIcon color="gray" />
                </TouchableOpacity>

            )
        })
    }, [])
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            // allowsEditing: true,
            // aspect: [4, 3],
            // quality: 1,
        });

        console.log(result);
        if (!result.cancelled) {
            setImage(result.uri);
            setValues({ ...values, cover: result.uri })
        }
    };
    const [date, setDate] = useState(new Date(1598051730000));
    const [mode, setMode] = useState('date');
    const [show, setShow] = useState(false);

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate;
        setShow(false);
        setDate(currentDate);
        setValues({ ...values, dateEvent: moment(currentDate).format("DD/MM/YYYY"), time: moment(currentDate).format("HH:mm") })
    };



    const showMode = (currentMode) => {
        if (Platform.OS === 'android') {
            setShow(false);
            // for iOS, add a button that closes the picker
        }
        setMode(currentMode);
    };

    const showDatepicker = () => {
        setShow(true);
        showMode('datetime');
    };

    const showTimepicker = () => {
        showMode('time');
    };

    const handleCreate = () => {
        console.log(values)
    }
    return (
        <View className=" bg-white h-full  p-4 space-y-2">
            <View className="flex-row space-x-3 justify-end">
                <TouchableOpacity
                    onPress={pickImage}
                    className="border-2 border-blue-500 bg-blue-500 rounded w-auto flex-row items-center p-1 "
                >
                    <PhotographIcon size={20} color="#fff" />
                    <Text className="text-white text-sm font-bold"> Couverture Event</Text>
                </TouchableOpacity>
            </View>

            <KeyboardScrollView>


                <View className="pt-4">

                    {image && image ?
                        (
                            <View >
                                <Image source={{ uri: image }} className="w-full object-fit h-32" />
                                <TouchableOpacity onPress={() => setImage(null)} className="absolute z-10 -top-3 -right-2 p-1 bg-white rounded-full ">
                                    <XIcon size={15} color='red' />
                                </TouchableOpacity>

                            </View>


                        ) : <TouchableOpacity className="bg-slate-400 h-32" onPress={pickImage}>
                            <Image source={{ uri: 'https://reactnative-examples.com/wp-content/uploads/2022/02/default-loading-image.png' }} className="w-full object-fit h-32" />
                        </TouchableOpacity>
                    }
                </View>

                <View>
                    <Controls.Input label="Description" onChange={(value) => setValues({
                        ...values, location: value
                    })} />
                </View>

                <View className="pt-4">
                    <Text>Date et Heure Event</Text>


                    {show && (
                        <DateTimePicker
                            testID="dateTimePicker"
                            value={date}
                            mode={mode}
                            is24Hour={true}
                            onChange={onChange}
                        />
                    )}
                    {!show && (
                        <Button text={'Select Date et Heure'} onPress={showDatepicker} />)}
                </View>

            </KeyboardScrollView>
            <View className="absolute border-t-2 border-t-slate-300 inset-x-0 bottom-0 h-20 px-4 mb-4 mx-auto">
                <Button text={i18n.t('add')} onPress={handleCreate} />
            </View>
        </View>
    )
}

export default AddEventScreen