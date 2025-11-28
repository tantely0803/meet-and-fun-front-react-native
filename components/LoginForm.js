import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from "react";
import { useForm, Form } from "./useForm";
import Controls from "./controls/Controls";
import Button from './Button';
import i18n from '../i18n';
const initialValues = {
    email: "",
    password: "",
};
const LoginForm = (props) => {
    const { navigation } = props
    const [alertMsg, setAlertMsg] = useState()

    //validate form
    const validate = (fieldValues = values) => {
        let temp = { ...errors };
        if ("email" in fieldValues)
            temp.email = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(fieldValues.email)
                ? null
                : i18n.t('error.invalidEmail');
        if ("password" in fieldValues)
            temp.password = fieldValues.password ? null : i18n.t('error.requiredField');
        setErrors({
            ...temp,
        });
        if (fieldValues == values) return Object.values(temp).every((x) => x == null);
    };
    const { values, setValues, errors, setErrors, resetForm, handleInputChange } =
        useForm(initialValues, true, validate);

    const formLogin = [
        {
            type: "email",
            name: "email",
            label: i18n.t('email'),
            placeholder: "johnDoe@email.com",
            password: false,
            required: true,
        },
        {
            type: "password",
            name: "password",
            label: i18n.t('password'),
            placeholder: "******",
            password: true,
            required: true,
        },
    ];

    const handleSubmit = async () => {
        if (validate()) {
            try {
                //const response = await axios.post(`/api/users/login`, values)
                //await dispacth(login(response.data))
                navigation.navigate("Main")
            } catch (error) {
                setAlertMsg(error.response.data.msg)
            }
        }
    }

    //delet alert after  3 secondes
    useEffect(() => {
        if (alertMsg != '') {
            setTimeout(() => { setAlertMsg('') }, 3000);
        }

    }, [alertMsg])
    return (
        <>
            {alertMsg ? (<Alert msg={alertMsg} />) : null}
            <View className="w-[300px] space-y-5">

                {formLogin.map((item, i) => (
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

                <Button text={i18n.t('login')} onPress={() => handleSubmit()} />
                <Button text="Test to enter Home" onPress={() => navigation.navigate('Main')} />
            </View>
            <View className="h-20 items-center justify-center space-y-5 mt-2">
                <TouchableOpacity onPress={() => navigation.navigate('Register')} >
                    <Text className="text-sm font-bold">{i18n.t('register')}</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                    <Text className="text-sm font-bold">{i18n.t('forgotPassword')}</Text>
                </TouchableOpacity>
            </View>
        </>
    )
}

export default LoginForm