import { View, Text, SafeAreaView, ScrollView, TextInput, TouchableOpacity } from 'react-native'
import React, { useState, useLayoutEffect, useEffect, useRef } from 'react'
import CustomListItem from '../components/CustomListItem'
import { useNavigation, useFocusEffect } from "@react-navigation/native"
import { ArrowLeftIcon, SearchIcon } from "react-native-heroicons/outline"
import { io } from "socket.io-client";

const socket = io(`http://localhost:7000`);

const ConversationScreen = (props) => {
    const { navigation, route } = props
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false

        })
    }, [])
    const [conversations, setConversations] = useState([
        {
            id: 1,
            user1: {
                id: 1,
                username: "sitraka"
            },
            user2: {
                id: 2,
                username: "lorene"
            },
            lastMessage: "test"
        },
        {
            id: 2,
            user1: {
                id: 1,
                username: "sitraka"
            },
            user2: {
                id: 3,
                username: "yoan"
            },
            lastMessage: "test"
        }
    ]);

    const auth = {
        id: 1,
        username: "sitraka"
    }
    const [username, setUsername] = useState("sitraka");
    const [message, setMessage] = useState("");
    const [groupMessage, setGroupMessage] = useState({});
    const [receiver, setReceiver] = useState("");
    const receiverRef = useRef(null);

    const getReceiverName = (conversation) => {
        if (conversation.user1.id == auth.id) {
            return conversation.user2.username
        } else {
            return conversation.user1.username
        }
    }

    const sortNames = (username1, username2) => {
        return [username1, username2].sort().join("-");
    };

    const onUserSelect = (username) => {
        setReceiver(username);
        receiverRef.current = username;
        setStep((prevStep) => prevStep + 1);
    };

    const onChatClose = () => {
        setStep(1);
        receiverRef.current = null;
    };

    const sendMessage = (e) => {
        e.preventDefault();

        const data = {
            sender: username,
            receiver,
            message,
            media,
            avatar,
            view: false,
        };

        //here we are sending
        socket.emit("send_message", data);

        const key = sortNames(username, receiver);
        const tempGroupMessage = { ...groupMessage };
        if (key in tempGroupMessage) {
            tempGroupMessage[key] = [
                ...tempGroupMessage[key],
                { ...data, view: true },
            ];
        } else {
            tempGroupMessage[key] = [{ ...data, view: true }];
        }

        setGroupMessage({ ...tempGroupMessage });

        if (media !== null) {
            setMedia(null);
        }
        setMessage("");
    };

    const checkUnseenMessages = (receiver) => {
        const key = sortNames(username, receiver);
        let unseenMessages = [];
        if (key in groupMessage) {
            unseenMessages = groupMessage[key].filter((msg) => !msg.view);
        }

        return unseenMessages.length;
    };

    useEffect(() => {
        // socket.on("all_users", (users) => {
        //   console.log({ users });
        //   setUsers(users);
        // });

        socket.on("new_message", (data) => {
            console.log(data);

            console.log({ rec: receiverRef.current, data }, "asfedfee");

            setGroupMessage((prevGroupMessage) => {
                const messages = { ...prevGroupMessage };
                const key = sortNames(data.sender, data.receiver);

                if (receiverRef.current === data.sender) {
                    data.view = true;
                }

                if (key in messages) {
                    messages[key] = [...messages[key], data];
                } else {
                    messages[key] = [data];
                }

                return { ...messages };
            });
        });
    }, []);

    useEffect(() => {
        //here we are going to update view count of selected user = receiver
        updateMessageView();
    }, [receiver]);

    const updateMessageView = () => {
        const key = sortNames(username, receiver);
        if (key in groupMessage) {
            const messages = groupMessage[key].map((msg) =>
                !msg.view ? { ...msg, view: true } : msg
            );

            groupMessage[key] = [...messages];

            setGroupMessage({ ...groupMessage });
        }
    };

    useEffect(() => {
        const key = sortNames(username, receiver);
        if (key in groupMessage) {
            if (groupMessage[key].length > 0) {
                // gotoBottom();
            }
        }
    }, [groupMessage]);

    const enterChat = (id, chatName) => {
        navigation.navigate("Message", {
            id,
            chatName,
            socket
        })
    }
    return (
        <View className="bg-white pt-12">
            <View className="flex-row py-3 items-center mx-4 space-x-2">
                {/* <View>
                    <TouchableOpacity onPress={navigation.goBack} activeOpacity={0.5}>
                        <ArrowLeftIcon color='black' />
                    </TouchableOpacity>
                </View > */}




                <View className="flex-1 flex-row items-center">
                    <Text className="text-xl font-bold">Chat </Text>
                    <TextInput placeholder='Recherche' keyboardType='default' className="rounded bg-gray-100 p-2 flex-1" />
                </View>
                <TouchableOpacity >
                    <SearchIcon color={'black'} />
                </TouchableOpacity>
            </View>
            <ScrollView style={{ height: '100%' }}>
                {/* {conversations && conversations?.map(({ id, conversationName, lastMessage }) => (
                    <CustomListItem key={id} id={id} chatName={conversationName} enterChat={enterChat} last_msg={lastMessage} />
                ))} */}

                {conversations && conversations?.map((c) => (
                    <CustomListItem
                        key={c.id}
                        id={c.id}
                        username={auth.username}
                        chatName={getReceiverName(c)}
                        enterChat={enterChat}
                        last_msg={c.lastMessage} />
                ))}
            </ScrollView>
        </View>
    )
}

export default ConversationScreen