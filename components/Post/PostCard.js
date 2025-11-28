import { View, Text, Image, TouchableOpacity } from 'react-native'
import * as React from 'react'
import moment from "moment"
import 'moment/locale/fr'
import { Video } from 'expo-av'
import { ArrowLeftIcon, ThumbUpIcon, ChatIcon, ShieldExclamationIcon } from "react-native-heroicons/outline";
import i18n from '../../i18n'
import ReactionBox from '../reactions/ReactionBox'
import abbreviateNumber from '../../numberFormater'
const PostCard = (props) => {
    const { data } = props

    const [showMore, setShowMore] = React.useState(false)
    moment.locale('fr')


    return (
        <View className="bg-white h-auto w-full mb-2 py-3">
            <View className="flex-row gap-x-2 px-4">
                <View>
                    <Image source={{
                        url: data.user.profileImgUrl
                    }}
                        className='h-8 w-8  rounded-full object-contain'
                    />
                </View>

                <View className="flex-1">
                    <Text className="font-bold text-sm ">{data.user.username}</Text>
                    <Text className="font-medium text-xs text-gray-500 flex-1">{moment(data.createdAt).fromNow()}</Text>
                </View>
            </View>

            <View className="p-2">
                {/* Si Texte */}
                <Text className=" text-sm" numberOfLines={showMore ? 0 : 3}>{data.text}</Text>
                {/* Si Texte */}
                {data.text.length > 59 ? (
                    <TouchableOpacity onPress={() => setShowMore(!showMore)}>
                        <Text className="text-slate-500"> {showMore ? i18n.t('viewLess') : i18n.t('viewMore')}</Text>
                    </TouchableOpacity>

                ) : null}

            </View>


            {/* Si image exist */}
            {data.img ? (
                <View>
                    <Image source={{
                        url: data.img
                    }}
                        className='h-64 object-contain '
                    />
                </View>
            ) : null}

            {/* Si video exist */}
            {data.video ? (

                <View>
                    <Video
                        className="h-64"
                        source={{ uri: data.video }}
                        useNativeControls
                        isLooping
                        resizeMode="contain" />
                </View>
            ) : null}

            <View className='px-4 py-2'>
                <Text className="text-xs  "> {abbreviateNumber(data.likes)} Reactions</Text>
            </View>
            <View className=" flex-row justify-between items-center space-x-3 border-t-[1px] border-t-slate-200 mx-2">
                <ReactionBox />
                <TouchableOpacity>
                    <ShieldExclamationIcon color="#64748b" size={20} />
                </TouchableOpacity>
            </View>


        </View>
    )
}

export default PostCard