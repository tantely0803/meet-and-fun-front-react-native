import { View, Text, TouchableOpacity, Switch } from 'react-native'
import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { useForm, Form } from "./useForm";
import Controls from "./controls/Controls";
import Button from './Button';
import i18n from '../i18n';
import { registerMember } from '../actions/auth'
const initialValues = {
    username: "",
    email: "",
    password: "",
    confPassword: ""
}
const RegisterForm = (props) => {
    const { navigation } = props
    const [alertMsg, setAlertMsg] = useState()
    const [isEnabled, setIsEnabled] = useState(false);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);

    //validate
    const validate = (fieldValues = values) => {
        let temp = { ...errors };
        if ('username' in fieldValues)
            temp.username = fieldValues.username ? null : i18n.t('error.requiredField')
        if ("email" in fieldValues)
            temp.email = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(fieldValues.email)
                ? null
                : i18n.t('error.invalidEmail');
        //temp.email = (/$^|.+@.+..+/).test(fieldValues.email) ? "" : t("error.invalidEmail")
        if ("password" in fieldValues)
            temp.password = fieldValues.password ? null : i18n.t('error.requiredField');
        if ('confPassword' in fieldValues)
            temp.confPassword = fieldValues.confPassword ? null : i18n.t('error.requiredField')
        setErrors({
            ...temp,
        });
        if (fieldValues == values) return Object.values(temp).every((x) => x == null);
    };

    const { values, setValues, errors, setErrors, resetForm, handleInputChange } =
        useForm(initialValues, true, validate);

    const formRegisterBeforeSwitch = [
        {
            name: 'username',
            type: 'text',
            label: i18n.t('username'),
            placeholder: 'Votre Pseudo',
            password: false,
        },
        {
            name: 'email',
            type: 'email',
            label: i18n.t('email'),
            placeholder: 'Email',
            password: false,
        }
    ];

    const formRegisterAfterSwitch = [
        {
            name: 'password',
            type: 'password',
            label: i18n.t('password'),
            placeholder: '••••••••',
            password: true,
        },
        {
            type: "password",
            name: "confPassword",
            label: i18n.t('confirmPassword'),
            placeholder: "******",
            password: true,
        },
    ];

    const formRegister = [
        {
            name: 'username',
            type: 'text',
            label: i18n.t('username'),
            placeholder: 'Votre Pseudo',
            password: false,
        },
        {
            name: 'email',
            type: 'email',
            label: i18n.t('email'),
            placeholder: 'Email',
            password: false,
        },
        {
            name: 'password',
            type: 'password',
            label: i18n.t('password'),
            placeholder: '••••••••',
            password: true,
        },
        {
            type: "password",
            name: "confPassword",
            label: i18n.t('confirmPassword'),
            placeholder: "******",
            password: true,
        },
    ];

    const handleSubmit = async () => {

        if (validate()) {
            try {
                // console.log("HERE", isEnabled)

                //check if user want to be a partner 
                //if not
                if (!isEnabled) 
                {
                    await props.registerMember(
                        { 
                            pseudo : values.username ,
                            email : values.email,
                            password : values.password,
                            type : values.type
                        },
                        navigation
                      );
                    //return navigation.navigate('RegisterInfo')
                }
                
                else{
                    return navigation.navigate('RegisterInfoPartner')
                }
                

                //else
               
            } catch (error) {

                //setAlertMsg(error.response.data.msg)
                //dispacth(addAlert(errorMsg))
            }

        }
    }


    //this is just for devleopment
    const handleSubmitDev = async () => {

        try {
            console.log("HERE", isEnabled)

            //check if user want to be a partner 
            //if not
            if (!isEnabled) return navigation.navigate('RegisterInfo')

            //else
            navigation.navigate('RegisterInfoPartner')

        } catch (error) {

        }

    }

    useEffect(() => {
        if (alertMsg != '') {
            setTimeout(() => { setAlertMsg('') }, 3000);
        }

    }, [alertMsg])
    return (
        <>
            {alertMsg ? (<Alert msg={alertMsg} />) : null}
            <View className="w-[300px] space-y-5">
                {formRegisterBeforeSwitch.map((item, i) => (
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

                <View className="gap-x-2 flex-row items-center">
                    <Text>{i18n.t('becomePartner')}</Text>
                    <Switch
                        trackColor={{ false: "#767577", true: "#81b0ff" }}
                        thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
                        ios_backgroundColor="#3e3e3e"
                        onValueChange={toggleSwitch}
                        value={isEnabled}
                    />

                </View>

                {formRegisterAfterSwitch.map((item, i) => (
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

                <Button text={i18n.t('register')} onPress={() => handleSubmit()} />
                <Button text="Test next dev " onPress={() => handleSubmitDev()} />

            </View>
            <View className="h-20 items-center justify-center space-y-5 mt-2">
                <TouchableOpacity onPress={() => navigation.navigate('Login')} >
                    <Text className="text-sm text-slate-500 font-bold">{i18n.t('alreadyHaveAccount')}</Text>
                </TouchableOpacity>


            </View>
        </>
    )
}



export default connect(null , { registerMember } ) (RegisterForm)