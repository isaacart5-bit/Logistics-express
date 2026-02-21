import { View, TextInput,} from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const Input = ({placeholder, type})=>{

    return(
    <View style={{flex:1, justifyContent:'center', paddingHorizontal:30}}>
       
            <View style={{position:'relative'}}>
              <TextInput keyboardType={type} 
              style={{
                  paddingLeft:40, 
                  borderWidth:1, 
                  borderColor:'gray',
                  height:36, width:"100%", 
                  backgroundColor:'white', fontSize:18,
                  color:'black', fontWeight:'normal',
                  borderRadius:25}} 
                  placeholderTextColor={'black'} 
                  placeholder={placeholder} 
              />
             
              <MaterialIcons name="search" size={24} color="gray" style={{position:'absolute', left:10, top:6}}/>
            </View>
            
            
        </View>
    )

}



export default Input;