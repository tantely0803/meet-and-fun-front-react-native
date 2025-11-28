import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useLayoutEffect } from "react";
import { useForm, Form } from "../useForm";
import Controls from "../controls/Controls";
import Button from '../Button';
import i18n from '../../i18n';
const initialValues = {
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
    gender: "",
}
const InfoPersoForm = (props) => {
    const { navigation } = props
    const [alertMsg, setAlertMsg] = useState()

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

    useLayoutEffect(() => {
        if (alertMsg != '') {
            setTimeout(() => { setAlertMsg('') }, 3000);
        }

    }, [])
    return (
        <>
            {alertMsg ? (<Alert msg={alertMsg} />) : null}
            <View className="w-[300px] space-y-5">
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
                <View>
                    <Button text={i18n.t('next')} onPress={() => handleSubmit()} onlyBorder />
                    <Button text={i18n.t('next')} onPress={() => navigation.navigate('RegisterSelectProfile')} onlyBorder />
                </View>
            </View>

        </>
    )
}

export default InfoPersoForm