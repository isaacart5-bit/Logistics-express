
import { View, StyleSheet, Image } from "react-native";

const userProfilePic = ({source}) => {
return (
    <View style={[styles.ProfilePicContainer, {width:50, height:50, marginTop:-7}]}>
    <Image source={source} style={[styles.ProfilePic, {width:50, height:50, borderRadius:25}]}/>

    </View>

);
};

const styles= StyleSheet.create({
    ProfilePicContainer:{
        justifyContent: 'center',
        alignItems:'center'
    },
    ProfilePic:{
        resizeMode: 'cover',
        
    }
})

export default userProfilePic;