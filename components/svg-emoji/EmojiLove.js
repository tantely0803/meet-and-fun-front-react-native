import { View, Text, Image } from 'react-native'
import React from 'react'
import Svg, {
    G,
    Path,
    Defs,
    LinearGradient,
    Stop,
    ClipPath,
} from "react-native-svg"
const EmojiLove = ({ props }) => {
    return (
        <Svg
            width={24}
            height={24}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <G clipPath="url(#a)">
                <Path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z" fill="url(#b)" />
                <Path
                    d="M15.71 6C12.412 6 12 8.736 12 8.736S11.589 6 8.292 6c-3.171 0-4.095 3.333-3.708 5.115 1.02 4.71 7.416 8.01 7.416 8.01s6.398-3.3 7.418-8.01C19.803 9.333 18.878 6 15.71 6Z"
                    fill="#fff"
                />
            </G>
            <Defs>
                <LinearGradient
                    id="b"
                    x1={12}
                    y1={0}
                    x2={12}
                    y2={24}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#FF6680" />
                    <Stop offset={1} stopColor="#E61739" />
                </LinearGradient>
                <ClipPath id="a">
                    <Path fill="#fff" d="M0 0h24v24H0z" />
                </ClipPath>
            </Defs>
        </Svg>
    );
}

export default EmojiLove