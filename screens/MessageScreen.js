import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, PlatformColor, ScrollView, TextInput, Keyboard } from 'react-native'
import React, { useLayoutEffect, useState } from 'react'
import SimpleHeader from '../components/SimpleHeader'
import { useNavigation } from '@react-navigation/native'
import { Ionicons } from "@expo/vector-icons"
const MessageScreen = (props) => {
    const navigation = useNavigation()
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState()
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,

        })
    }, [])

    const sendMessage = () => {

    }
    return (
        <>
            <SimpleHeader hasBackButton title="username" />
            <KeyboardAvoidingView behavior={Platform.OS == "ios" ? "padding" : "height"} style={styles.container} keyboardVerticalOffset={0}>
                <>
                    <ScrollView contentContainerStyle={{ paddingTop: 15 }}>

                        {messages?.map((m, i) =>
                            m.sender == auth.id ? (
                                <View key={i} style={styles.reciever}>
                                    <Text className="text-black ml-2 font-medium">{m.text}</Text>
                                </View>

                            ) : (
                                <View key={i} style={styles.sender}>
                                    <Avatar
                                        rounded
                                        position="absolute"
                                        size={20}
                                        bottom={-15}
                                        left={-5}
                                        containerStyle={{
                                            position: "absolute",
                                            bottom: -15,
                                            left: -5
                                        }}
                                        source={{ uri: "https://cencup.com/wp-content/uploads/2019/07/avatar-placeholder.png" }} />

                                    <Text className="text-white mr-2 mb-1 font-medium">{m.text}</Text>
                                </View>
                            )
                        )}
                    </ScrollView>
                    <View className='flex-row items-center w-full p-2 pb-5 bg-white'>
                        <TextInput placeholder='Message'
                            value={input}
                            onChangeText={text => setInput(text)}
                            style={styles.input}
                            onSubmitEditing={sendMessage}
                        />
                        <TouchableOpacity activeOpacity={0.5} onPress={sendMessage}>
                            <Ionicons name='send' size={24} color="#2B68E6" />
                        </TouchableOpacity>
                    </View>

                </>
            </KeyboardAvoidingView>
        </>
    )
}

export default MessageScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    reciever: {
        padding: 15,
        backgroundColor: "#ECECEC",
        alignSelf: "flex-end",
        borderRadius: 20,
        marginRight: 15,
        marginBottom: 20,
        maxWidth: "80%",
        position: "relative"
    },
    sender: {
        padding: 15,
        backgroundColor: "#2B68E6",
        alignSelf: "flex-start",
        borderRadius: 20,
        margin: 15,
        maxWidth: "80%",
        position: "relative",
    },
    footer: {
        flexDirection: 'row',
        alignItems: "center",
        width: '100%',
        padding: 15
    },
    input: {
        bottom: 0,
        height: 40,
        flex: 1,
        marginRight: 15,
        borderColor: "transparent",
        backgroundColor: "#ECECEC",
        borderWidth: 1,
        padding: 10,
        color: 'grey',
        borderRadius: 30
    }
})