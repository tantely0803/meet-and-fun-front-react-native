import { View, Text, Pressable, Dimensions } from 'react-native'
import React from 'react'
const { width, height } = Dimensions.get('window')

const Backdrop = ({ ...rest }) => {
    return (
        <Pressable {...rest}
            //className={`!bg-indigo-600 absolute  w-[12000px] h-[1200px] left-0 flex-1 pb-[500px]`}
            style={{
                flex: 1,
                position: 'absolute',
                //backgroundColor: 'green',
                width: width,
                height: height,
                // transform: [{ translateX: -16 }],
                //zIndex: 100000000000

            }}
        />

    )
}

export default Backdrop