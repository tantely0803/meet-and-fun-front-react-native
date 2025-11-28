import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import React, { useState, useEffect, useLayoutEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import ImagePost from "../components/ImagePost";
import Button from "../components/Button";
import {
  PhotographIcon,
  VideoCameraIcon,
  PencilIcon,
} from "react-native-heroicons/outline";
import VideoPost from "../components/VideoPost";
import KeyboardScrollView from "../components/KeyboardScrollView";
import { useNavigation } from "@react-navigation/native"
import { XIcon } from "react-native-heroicons/outline"

const ExprimerScreen = () => {
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const navigation = useNavigation()
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <XIcon color="gray" />
        </TouchableOpacity>

      ),
      // headerRight: () => (
      //   <TouchableOpacity className="bg-blue-400 p-2 rounded" onPress={() => navigation.goBack()}>
      //     <Text className="text-white ">Publier</Text>
      //   </TouchableOpacity>

      // )
    })
  }, [])
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      // allowsEditing: true,
      // aspect: [4, 3],
      // quality: 1,
    });

    console.log(result);

    if (!result.cancelled) {
      if (result.type == "image") {
        setImage(result.uri);
      } else if (result.type == "video") {
        setVideo(result.uri);
      }
    }
  };
  return (
    <View className="relative bg-white h-full p-4 space-y-2">
      <View className="flex-row space-x-3 justify-end">
        <TouchableOpacity
          onPress={pickImage}
          className="border-2 border-blue-500 bg-blue-500 rounded w-auto flex-row items-center p-1 "
        >
          <PhotographIcon size={20} color="#fff" />
          <VideoCameraIcon size={20} color="#fff" />
          <Text className="text-white text-sm font-bold"> Media</Text>
        </TouchableOpacity>

        {/* <TouchableOpacity onPress={pickImage}
className="border-2 border-indigo-600  rounded w-auto flex-row items-center px-2">
  <VideoCameraIcon color='#7c3aed' fill="indigo"/>
  <Text className="text-indigo-600"> Video</Text>
</TouchableOpacity> */}
      </View>

      <KeyboardScrollView>
        <View className="flex-none ">
          <View className="flex-row space-x-2 flex-1 bg-gray-200 p-2 ">
            <TextInput
              multiline={true}
              numberOfLines={10}
              placeholder="Exprimez-vous"
              keyboardType="default"

              className="rounded w-full min-h-10 h-32"
            />
          </View>
        </View>

        <View>
          {image && <ImagePost uri={image} setImage={setImage} />}

          {video && <VideoPost uri={video} setVideo={setVideo} />}
        </View>
      </KeyboardScrollView>
      <View className="absolute border-t-2 border-t-slate-300 inset-x-0 bottom-0 h-20 px-4 mb-4 mx-auto">
        <Button text="Publier" onPress={pickImage} />
      </View>
    </View>
  );
};

export default ExprimerScreen;
