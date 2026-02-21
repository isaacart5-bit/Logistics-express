import { View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from "../components/input";
import Post from '../components/Post';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';




export default function index (){
  return(

    <SafeAreaView style={{
      backgroundColor: 'offwhite',
    //backgroundColor: lightMode ? 'off-white' :'black' ,
      flex:1,
      
    }}>
      <ScrollView>
      {/* logo and search bar */}
      <View style={{marginTop:15, marginBottom:10, borderRadius:12, paddingHorizontal:10, backgroundColor:"white", height:60, flexDirection: 'row'}}>
        <Image source={require("../assets/images/genetics.jpg")} style={{width:40, height:40, resizeMode:'contain', marginTop:10, marginRight:10, borderRadius:25}}/>
        <Input type={'default'} placeholder='Search'/>
        <TouchableOpacity>
         <MaterialCommunityIcons name="chat-processing" size={35} color="black" style={{width:40, height:40, resizeMode:'contain', marginTop:10, marginRight:10}} />
        </TouchableOpacity>
       
      </View>

      {/* Post and Content */}
      <Post title={"Archibold Buah-Kwofie"} headline={"Enterpreneur | Business Developer"} body={"I am happy to share that I am starting a new postion as Director of the Nuclear Power Institute at GAEC"} source={require("../assets/images/executive.jpg")}/>
      <Post title={"Godfred Adu"} headline={"Enterpreneur | Business Developer"} body={"I am happy to share that I am starting a new position as the Cheif Executive Officer of Adu's Consult Firm"} source={require("../assets/images/firebird.webp")}/>
      <Post title={"Prince Quoffie"} headline={"Enterpreneur | Business Developer"} body={"i believe there's a time when you push a market to see your vision, try your product, or believe in what you are building, it will work out"} source={require("../assets/images/Godbless.jpg")}/>
      <Post title={"Godfred Adu"} headline={"Enterpreneur | Business Developer"} body={"I am happy to share that I am starting a new position as the Cheif Executive Officer of Adu's Consult Firm"} source={require("../assets/images/Director.jpg")}/>
      <Post title={"Jacob Quesie"} headline={"Enterpreneur | Business Developer"} body={"i believe there's a time when you push a market to see your vision, try your product, or believe in what you are building, it will work out"} image={require("../assets/images/stocks.jpg")} source={require("../assets/images/stocks.jpg")}/>
      <Post title={"Cell and Molecular Biology"} headline={"Yash Bhandare | Molecular Biologist"} body={"Gene expression analysis powering the next era of biological discovery and precision research"} image={require("../assets/images/biotechnology.jpg")} source={require("../assets/images/biotechnology.jpg")}/>
      <Post title={"Molecular Biology"} headline={"Enterpreneur | Business Developer"} body={"Gene expression analysis powering the next era of biological discovery and precision research"} image={require("../assets/images/genetics.jpg")}source={require("../assets/images/genetics.jpg")}/>
      <Post title={"Arnold Boateng"} headline={"Enterpreneur | Business Developer"} body={"I am happy to share that I am starting a new postion as Director of the Nuclear Power Institute at GAEC"}image={require("../assets/images/New technology.jpg")}source={require("../assets/images/New technology.jpg")}/>
      <Post title={"BNARI - GAEC"} headline={"Research Institute"} body={"2nd Edition | Yoghurt production and marketing training"} image={require("../assets/images/gaec (1).jpg")}source={require("../assets/images/gaec (1).jpg")}/>
      <Post title={"Biochemistry"} headline={"Enterpreneur | Business Developer"} body={"Gene expression analysis powering the next era of biological discovery and precision research"}image={require("../assets/images/biochemistry.jpg")}source={require("../assets/images/biochemistry.jpg")}/>
      <Post title={"Godfred Adu"} headline={"Enterpreneur | Business Developer"} body={"I am happy to share that I am starting a new position as the Cheif Executive Officer of Adu's Consult Firm"} image={require("../assets/images/learning.jpg")}source={require("../assets/images/executive.jpg")}/>
     </ScrollView>
     

    </SafeAreaView>

  )

}