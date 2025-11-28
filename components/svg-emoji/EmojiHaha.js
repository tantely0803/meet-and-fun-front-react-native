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
const EmojiHaha = ({ props }) => {
    return (
        <Svg
        width={24}
        height={24}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <G clipPath="url(#a)">
          <Path d="M24 12A12 12 0 1 1-.002 12 12 12 0 0 1 24 12" fill="url(#b)" />
          <Path
            d="M4.5 12.012C4.5 15.034 6.009 21 12 21c5.99 0 7.5-5.966 7.5-8.988 0-.239-2.415-1.512-7.5-1.512s-7.5 1.274-7.5 1.512Z"
            fill="url(#c)"
          />
          <Path
            d="M6.811 18.75C8.018 20.242 9.672 21 12.015 21c2.345 0 3.982-.758 5.188-2.25-.826-.882-2.398-2.25-5.188-2.25-2.79 0-4.376 1.368-5.204 2.25Z"
            fill="url(#d)"
          />
          <Path
            d="M9.32 6.216c.394.282.752.683.614 1.182-.106.381-.29.554-.632.555-1.17.018-2.563.384-3.76.92-.097.043-.295.132-.497.127-.186-.004-.377-.087-.491-.355-.1-.236-.11-.582.414-.897.817-.495 1.886-.72 2.864-.906A10.594 10.594 0 0 0 5.859 5.69c-.64-.291-.57-.686-.484-.9.19-.476.913-.294 1.617.039.82.383 1.6.848 2.327 1.387Zm5.365 0a13.43 13.43 0 0 1 2.325-1.387c.705-.333 1.425-.515 1.617-.04.085.215.156.61-.485.9-.696.312-1.356.698-1.969 1.153.975.184 2.045.41 2.86.906.524.315.514.66.415.897-.116.27-.305.35-.491.355-.203.005-.4-.084-.498-.127-1.195-.536-2.588-.9-3.756-.918-.342-.003-.526-.176-.633-.555-.136-.5.22-.9.615-1.182v-.002Z"
            fill="#2A3755"
          />
        </G>
        <Defs>
          <LinearGradient
            id="b"
            x1={12}
            y1={2.46}
            x2={12}
            y2={24}
            gradientUnits="userSpaceOnUse"
          >
            <Stop stopColor="#FEEA70" />
            <Stop offset={1} stopColor="#F69B30" />
          </LinearGradient>
          <LinearGradient
            id="c"
            x1={12}
            y1={10.5}
            x2={12}
            y2={21}
            gradientUnits="userSpaceOnUse"
          >
            <Stop stopColor="#472315" />
            <Stop offset={1} stopColor="#8B3A0E" />
          </LinearGradient>
          <LinearGradient
            id="d"
            x1={12.008}
            y1={16.5}
            x2={12.008}
            y2={20.186}
            gradientUnits="userSpaceOnUse"
          >
            <Stop stopColor="#FC607C" />
            <Stop offset={1} stopColor="#D91F3A" />
          </LinearGradient>
          <ClipPath id="a">
            <Path fill="#fff" d="M0 0h24v24H0z" />
          </ClipPath>
        </Defs>
      </Svg>
    )
}

export default EmojiHaha