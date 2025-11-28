import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const CustomButtonReaction = ({ emoji, text, color, ...rest }) => {
    return (
        <TouchableOpacity {...rest} activeOpacity={0.7} style={styles.root} >
            <View style={styles.container}>
                {emoji}
                <View style={{ paddingHorizontal: 4 }} />
                <Text style={[styles.text, { color: color }]}>{text}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default CustomButtonReaction

const styles = StyleSheet.create({
    root: {
        //backgroundColor: 'rgba(0,0,0,0.14)',
        padding: 8
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    text: {
        textTransform: 'capitalize',
        fontSize: 13,
        fontWeight:'bold'
    }
})