import { View, Text, Image, Dimensions, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import CustomButtonReaction from './CustomButtonReaction';
import Backdrop from './Backdrop';
import { AnimatePresence, View as MotiView } from 'moti'
import EmojiLike from '../svg-emoji/EmojiLike';
import EmojiLove from '../svg-emoji/EmojiLove';
import EmojiWow from '../svg-emoji/EmojiWow';
import EmojiHaha from '../svg-emoji/EmojiHaha';
import EmojiCare from '../svg-emoji/EmojiCare';
import Nolike from '../svg-emoji/NoLike';
import EmojiItem from './EmojiItem';
import Svg, { Circle, Rect, LinearGradient, Path, Defs, Stop } from 'react-native-svg';
import { ArrowLeftIcon, ThumbUpIcon, ChatIcon, ShieldExclamationIcon } from "react-native-heroicons/outline";

import Hint from './Hint';
import { Host, Portal } from 'react-native-portalize';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { event } from 'react-native-reanimated';


const { width, height } = Dimensions.get('screen')
// var images = [
//     { id: 'like', img: 'http://i.imgur.com/LwCYmcM.gif' },
//     { id: 'love', img: 'http://i.imgur.com/k5jMsaH.gif' },
//     { id: 'haha', img: 'http://i.imgur.com/f93vCxM.gif' },
//     { id: 'yay', img: 'http://i.imgur.com/a44ke8c.gif' },
//     { id: 'wow', img: 'http://i.imgur.com/9xTkN93.gif' },

// ];
// car https://i.imgur.com/PxTGSXY.gif
const items = [
    { id: 1, title: 'like', emoji: <EmojiLike />, color: "rgb(32,120,244)" },
    { id: 2, title: 'love', emoji: <EmojiLove />, color: "rgb(249,62,88)" },
    { id: 3, title: 'wow', emoji: <EmojiWow />, color: "rgb(247,177,37)" },
    { id: 4, title: 'haha', emoji: <EmojiHaha />, color: "rgb(247,177,37)" },
    { id: 5, title: 'care', emoji: <EmojiCare />, color: "rgb(247,177,37)" },
    { id: 0, title: 'like', emoji: <Nolike />, color: "rgb(32,120,244)" },

]
const ReactionBox = () => {
    const [current, setCurrent] = useState(null)
    const [show, setShow] = useState(false)
    const [showHint, setShowHint] = useState(false)

    const bntPressHandler = () => {
        setCurrent(null)
        setShow(true)
        setShowHint(false)
    }

    const onClose = () => {
        setShow(false)
        setShowHint(false)
        setCurrent(null)
    }

    const onGesture = (event) => {
        //when gesture gone outside the container
        // console.log(event.nativeEvent.absoluteY)
        if (event.nativeEvent.absoluteY >= 0 && event.nativeEvent.absoluteY <= 242) {
            setShowHint(false)

        } else {
            setShowHint(true)
            setCurrent(null)
        }
        const currentItem = Math.floor(event.nativeEvent.x / 50)
        if (currentItem >= 0 && currentItem < items.length) {
            setCurrent(currentItem)
        } else {
            setCurrent(null)
        }
        //console.log(currentItem)
    }
    //console.log(current)
    const gestureEnded = (event) => {
        setShow(false)
        setShowHint(false)
    }

    const emojiPressHandler = (index) => {
        setShow(false);
        setShowHint(false)
        setCurrent(index)
    }

    const handleClick = () => {
        if (current != null) {
            setCurrent(null)
        } else {
            setCurrent(0)
        }
        console.log(current)
    }
    return (
        <View>
            <AnimatePresence>
                {show &&
                    <PanGestureHandler onGestureEvent={onGesture} onEnded={gestureEnded}>
                        <MotiView
                            // className={`absolute bg-red-500 w-[${width}] bottom-0 z-10 left-0 h-20 `}
                            style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                height: 150,
                                //width: 300,
                                //backgroundColor: 'red',
                                justifyContent: "center",
                                zIndex: 10
                            }}
                            from={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >

                            <MotiView style={{ alignItems: 'center' }}
                                from={{ translateY: 40, opacity: 1 }}
                                animate={{ translateY: 0, opacity: 1 }}
                                exit={{ translateY: 40, opacity: 1 }}
                                transition={{ duration: 400 }}
                            >
                                <View style={{ flexDirection: 'row', borderRadius: 33, backgroundColor: "#fff", position: 'absolute', left: -15 }}>
                                    {items.filter(item => item.id != 0).map((item, index) =>
                                        <EmojiItem
                                            onPress={() => emojiPressHandler(index)}
                                            key={index} data={item} index={index} scaled={current === index} />)}

                                </View>
                            </MotiView>

                        </MotiView>
                    </PanGestureHandler>
                }
            </AnimatePresence>
            {show && <Hint hint={showHint} />}
            {show && <Backdrop onPress={onClose} />}

            {/* {current && current != null ? (
                <CustomButtonReaction
                    onLongPress={bntPressHandler}
                    onPress={handleClick}
                    color={current === null ? '#000' : items[current].color}
                    emoji={items[current === null ? 0 : current].emoji}
                    text={items[current === null ? 0 : current].title}
                />) :
                (<TouchableOpacity onPress={handleClick} onLongPress={bntPressHandler}>
                    <ThumbUpIcon color="black" size={25} />
                </TouchableOpacity>)
            } */}

            <CustomButtonReaction
                onLongPress={bntPressHandler}
                onPress={handleClick}
                color={current === null ? '#000' : items[current].color}
                emoji={items[current === null ? 5 : current].emoji}
                text={items[current === null ? 5 : current].title}
            />

        </View>
    )
}

export default ReactionBox