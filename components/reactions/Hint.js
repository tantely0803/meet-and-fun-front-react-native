import { View, Text } from 'react-native'
import React from 'react'
import { View as MotiView } from "moti"
import i18n from '../../i18n'
const Hint = ({ hint }) => {
    return (
        <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={[{
                position: 'absolute',
                bottom: 0,
                backgroundColor: '#fff',
                justifyContent: "center",
                zIndex: 9,
                width: '100%',
                height: 56
            }, !hint && {
                flexDirection: 'row', alignItems: 'center', justifyContent: "space-evenly"
            }]}>
            {hint ?
                (<Text className="text-slate-800 font-semibold text-center">{i18n.t('releaseToSave')}</Text>) : (
                    Array.from({ length: 10 }).map((_, index) => (
                        <View key={index} style={{ width: 5, height: 5, backgroundColor: "#eee" }} />
                    ))
                )}
        </MotiView>
    )
}

export default Hint