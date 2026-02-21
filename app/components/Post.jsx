import { View, Text, StyleSheet, Image} from "react-native";
import UserProfilePic from "./userProfilePic";
import ViewMore from "./ViewMore";
import PostCounter from "./PostButton";

const Post = ({title,body,headline,image, source}) => {
    return (
        <View style= {style.container}>
        <View style= {style.headerRow}>
        <UserProfilePic source = {source} flexDirection={"row"}/>
         <View style= {{...style.header, marginBottom:5}}>
         <Text style= {style.heading}>{title}</Text>
         <Text style= {style.headline}>{headline}</Text>
         </View>
         </View>


         <ViewMore numberOfLines={1}>    
         <Text style= {style.body}>{body}</Text>
         </ViewMore> 
         
        
         <Image style={style.images} source={image}/>     
        
         <PostCounter likes={120} comments={45} reposts={10}/>
        
        </View>

    ) 
}

const style = StyleSheet.create({
    header:{
        flexDirection:'column',
        gap:2,
        marginBottom:5,
    },
    headerRow:{
        flexDirection:'row',
        gap:10,
        marginBottom:5,
    },
    heading: {
        fontSize:17,
        fontWeight: 'bold',
        
    },
     headline: {
        fontSize: 14,
        fontWeight: 'normal',
        color:'gray',
        gap:5,
    },
    body: {
        fontSize:18,
        fontWeight: 'normal',
        color:'black',
        marginBottom:5,
    },
        images:{
        width:'100%',
        height:250,
        resizeMode:'cover',
    },
container:{
    gap:3,
    alignItems:"left",
    backgroundColor:'white',
    padding:15,
    borderRadius:10,
    marginBottom:8,
}
})

export default Post
