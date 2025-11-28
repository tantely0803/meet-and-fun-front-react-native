//import liraries
import React, { useLayoutEffect, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { XIcon } from 'react-native-heroicons/outline';
import Button from '../components/Button';
import KeyboardScrollView from '../components/KeyboardScrollView';
//import RangeSlider from "../components/RangeSlider";
// create a component
import Controls from '../components/controls/Controls';
import i18n from '../i18n';
import RangeSlider, { Slider } from 'react-native-range-slider-expo';

const FilterScreen = (props) => {
    const { navigation } = props
    const [fromValue, setFromValue] = useState(0);
    const [toValue, setToValue] = useState(0);
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [isFocus2, setIsFocus2] = useState(false);
    const [filterValue, setFilterValue] = useState({});

    const [low, setLow] = useState(0);
    const [high, setHigh] = useState(52);

    const [group, setGroups] = useState([
        { label: 'group1', value: 1 },
        { label: 'group2', value: 2 }]);

    const gender = [
        { label: i18n.t('male'), value: 'M' },
        { label: i18n.t('female'), value: 'F' }
    ];

    useLayoutEffect(() => {
        navigation.setOptions({
            title: "",
            headerLeft: () => (
                <View>
                    <TouchableOpacity style={{
                        marginLeft: 10
                    }} onPress={navigation.goBack} activeOpacity={0.5}>
                        <XIcon color="black" />
                    </TouchableOpacity>
                </View >
            )
        })
    }, [])
    const handleSubmit = () => {
        console.log(filterValue)
    }

    useEffect(() => {
        console.log(filterValue)
    }, [filterValue]);


    useEffect(() => {
        setFilterValue({
            ...filterValue,
            formAge: fromValue,

        })
    }, [fromValue]);

    useEffect(() => {
        setFilterValue({
            ...filterValue,
            toAge: toValue,
        })
    }, [toValue]);
    return (
        <>
            <KeyboardScrollView >
                <View className="mx-4 flex-1 pt-2 flex gap-y-5  ">
                    <View >
                        <Text>{i18n.t('gender')}</Text>
                        <Dropdown
                            className="mt-3"
                            style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={gender}
                            //search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder={!isFocus ? i18n.t('gender') : '...'}
                            searchPlaceholder="Search..."
                            value={value?.gender || ''}
                            onFocus={() => setIsFocus(true)}
                            onBlur={() => setIsFocus(false)}
                            onChange={item => {
                                setFilterValue({
                                    ...filterValue,
                                    gender: item.value
                                });
                                setIsFocus(false);
                            }}
                        />
                    </View>

                    <View className=" h-14">
                        <Text>{i18n.t('age')}</Text>
                        {/* <RangeSlider from={low} to={high} label="Age" onValueChanged={(newLow, newHigh) => {
                            setLow(newLow)
                            setHigh(newHigh)
                        }} /> */}
                        {/* <RangeSlider from={18} to={100} label="Age" low={low} high={high} setLow={setLow} setHigh={setHigh} /> */}

                        <RangeSlider min={5} max={25}
                            containerStyle={{
                                padding: 10,
                                marginBottom: 2
                            }}
                            showRangeLabels={false}
                            barHeight={8}
                            knobSize={20}
                            styleSize={'small'}
                            fromValueOnChange={value => setFromValue(value)}
                            toValueOnChange={value => setToValue(value)}


                        />
                    </View>

                    <View >
                        <Text>Groupes</Text>
                        <Dropdown
                            className="mt-3"
                            style={[styles.dropdown, isFocus2 && { borderColor: 'blue' }]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={group}
                            //search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder={!isFocus2 ? 'Select Groupes' : '...'}
                            searchPlaceholder="Search..."
                            value={value?.group || ''}
                            onFocus={() => setIsFocus2(true)}
                            onBlur={() => setIsFocus2(false)}
                            onChange={item => {
                                setFilterValue({
                                    ...filterValue,
                                    group: item.value
                                });
                                setIsFocus(false);
                            }}
                        />
                    </View>



                </View>

            </KeyboardScrollView>
            <View className=" absolute border-t-2 border-t-slate-300 inset-x-0 bottom-0 h-20 px-4 mb-4">
                <Button text="Confimer" onPress={handleSubmit} />
            </View>
        </>

    );
};


//make this component available to the app
export default FilterScreen;

const styles = StyleSheet.create({
    dropdown: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    icon: {
        marginRight: 5,
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
    },
    placeholderStyle: {
        fontSize: 16,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});
