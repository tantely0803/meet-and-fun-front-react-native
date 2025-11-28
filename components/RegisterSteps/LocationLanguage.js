import { StyleSheet, View, Text } from 'react-native'
import React from 'react'
import { Dropdown } from 'react-native-element-dropdown';
import { countries } from '../../countries';
import { languages } from '../../language';
import Button from '../Button';
import i18n from '../../i18n';
const LocationLanguage = (props) => {
    const { navigation } = props
    const [isFocus, setIsFocus] = React.useState(false);
    const [isFocus2, setIsFocus2] = React.useState(false);
    const [value, setValue] = React.useState({
        country: null,
        language: null
    });

    const handleSubmit = () => {
        try {
            console.log(value)
        } catch (error) {

        }
    }

    return (
        <>
            <View className="w-full px-10 flex gap-y-5">
                <View>
                    <Text>{i18n.t('country')}</Text>
                    <Dropdown
                        className="mt-3"
                        style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={countries}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={!isFocus ? i18n.t('search') : '...'}
                        searchPlaceholder={`${i18n.t('search')} ...`}
                        value={value?.country || ''}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                            setValue({
                                ...value,
                                country: item.value
                            });
                            setIsFocus(false);
                        }}
                    />
                </View>

                <View>
                    <Text>{i18n.t('language')}</Text>
                    <Dropdown
                        className="mt-3"
                        style={[styles.dropdown, isFocus2 && { borderColor: 'blue' }]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={languages}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={!isFocus2 ? i18n.t('search') : '...'}
                        searchPlaceholder={`${i18n.t('search')} ...`}
                        value={value?.language || ''}
                        onFocus={() => setIsFocus2(true)}
                        onBlur={() => setIsFocus2(false)}
                        onChange={item => {
                            setValue({
                                ...value,
                                language: item.value
                            });
                            setIsFocus2(false);
                        }}
                    />
                </View>
                <View>
                    <Button text={i18n.t('next')} onPress={() => handleSubmit()} onlyBorder />
                    <Button text={i18n.t('next')} onPress={() => navigation.navigate('RegisteAboutYou')} onlyBorder />
                </View>
            </View>
        </>
    )
}

export default LocationLanguage

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 16,
    },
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