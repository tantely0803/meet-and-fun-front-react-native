import { View, Text, Image } from 'react-native'
import * as React from 'react';
import Svg, {
    G,
    Path,
    Defs,
    LinearGradient,
    Stop,
    ClipPath,
} from "react-native-svg"

const EmojiLike = ({ props }) => {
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
                    d="M18.243 11.007c.264.184.507.367.507 1.011 0 .645-.343.906-.711 1.087.15.245.198.54.133.82-.115.515-.588.916-1.008 1.034.182.292.239.578.023.93-.277.443-.519.611-1.587.611h-4.35C9.768 16.5 9 15.681 9 15v-3.502c0-1.845 2.2-3.413 2.2-4.695l-.159-1.598c-.007-.098.012-.336.088-.405.12-.119.451-.3.952-.3.327 0 .545.061.801.184.872.416 1.098 1.468 1.098 2.313 0 .407-.621 1.625-.705 2.046 0 0 1.3-.287 2.818-.298 1.592-.009 2.624.285 2.624 1.263 0 .392-.328.785-.474.999ZM5.4 10.5h1.2a.9.9 0 0 1 .9.9v5.7a.9.9 0 0 1-.9.9H5.4a.9.9 0 0 1-.9-.9v-5.7a.9.9 0 0 1 .9-.9Z"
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
                    <Stop stopColor="#18AFFF" />
                    <Stop offset={1} stopColor="#0062DF" />
                </LinearGradient>
                <ClipPath id="a">
                    <Path fill="#fff" d="M0 0h24v24H0z" />
                </ClipPath>
            </Defs>
        </Svg>
    )
}

export default EmojiLike