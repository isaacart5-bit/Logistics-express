import {View, Text, TouchableOpacity, StyleSheet} from "react-native";
//import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const PostButton = ({IconComponent, icon, label, onPress}) => {
    return(
        <TouchableOpacity style={styles.button} onPress={onPress}> 
        <IconComponent name={icon} size={24} color="black" style={styles.icon} />
       {/*} <AntDesign name={icon} size={24} color="black" style={styles.icon}/>
        <FontAwesome5 name={icon} size={24} color="black" style={styles.icon} />
        <FontAwesome name={icon} size={24} color="black" style={styles.icon} />
        <MaterialCommunityIcons name={icon} size={24} color="black" style={styles.icon} />
       <Ionicons name={icon} size={20} color="gray" style={styles.icon} />} */}
      <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
)};

const PostCounter= ({likes=0, comments=0, shares=0}) => {
    return(
        <View>
        <View style={styles.counters}>
            <Text style={styles.counterText}>{likes} Likes</Text>
            <Text style={styles.counterText}>{comments} Comments</Text>
            <Text style={styles.counterText}>{shares} Shares</Text>
        </View>
        
       
      <View style={styles.footer}>
        <PostButton IconComponent={AntDesign} icon="like" label="Like" onPress={() => {}} />
        <PostButton IconComponent={FontAwesome5} icon="comment-dots" label="Comment" onPress={() => {}} />
        <PostButton IconComponent={MaterialCommunityIcons} icon="repeat" label="Repost" onPress={() => {}} />
        <PostButton IconComponent={FontAwesome} icon="send" label="Send" onPress={() => {}} />
      
        </View>
         </View>
    );
};

const styles = StyleSheet.create({
    counters:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center',
        paddingVertical:8,
        gap:50,
    },
    counterText:{
        fontSize:14,
        fontWeight:'bold',
        color:"gray",
    },
    footer:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        paddingVertical:8,
        gap:15,
    },
    button:{
        flexDirection:"row",
        alignItems:"center",
    },
    label:{
        fontSize:16,
        color:"gray",
        marginLeft:5,
    },
    icon:{
           marginRight:5,
    },
});

export default PostCounter;
