import { View, Text, TextInput } from 'react-native'
import React from 'react'
import Button from '../Button';
import i18n from '../../i18n';
import Controls from '../controls/Controls';

const AboutYou = (props) => {
    const { navigation } = props
    const [value, setValue] = React.useState({
        myBio: null
    });

    const handleSubmit = async () => {
        try {
            console.log(value)
        } catch (error) {

        }
    }
    return (
        <View className="w-[300px] space-y-2">


            <Controls.TextArea
                label={i18n.t('myBio')}
                placeholder={i18n.t('aboutYou')}
                numberOfLines={10}
                value={value.myBio || ''}
                onChange={(text) => setValue({ myBio: text })}
            />

            <View>
                <Button text={i18n.t('next')} onPress={() => handleSubmit()} onlyBorder />
                <Button text={'test Go Main'} onPress={() => navigation.navigate('Main')} onlyBorder />
            </View>
        </View>
    )
}

export default AboutYou