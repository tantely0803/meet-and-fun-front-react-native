import { View, Text } from 'react-native'
import React from 'react'
import RangeSlider, { Slider } from 'react-native-range-slider-expo';

const SliderInput = (props) => {
    const { label, name, value, error = null, onChange, max, min, step } = props
    return (
        <View>
            <Text>Age {min}</Text>
            <View className="flex-row justify-between">
                <Text>{min}</Text>
                <Text>{max}</Text>
            </View>

            <RangeSlider
                initialValue={Number(value)}
                showRangeLabels={false}
                min={min} max={max}
                step={step}
                valueOnChange={onChange}
                barHeight={11}
            />
        </View>
    )
}

export default SliderInput