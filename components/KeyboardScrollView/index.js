import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';

export default ({ children }) => {
    const headerHeight = useHeaderHeight();
    return (
        <KeyboardAvoidingView
            style={{
                flex: 1,
                flexDirection: 'column',
                justifyContent: 'center',
                paddingTop: Platform.select({ ios: 0, android: '0%' }),
                backgroundColor: "#FFFF"
            }}
            behavior={Platform.select({ ios: 'padding', android: null })}
            enabled
            // keyboardVerticalOffset={Platform.select({
            //     ios: 0,
            //     android: 100,
            // })}
            keyboardVerticalOffset={headerHeight + StatusBar.currentHeight}
        >
            <ScrollView>
                <View >{children}</View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
};
