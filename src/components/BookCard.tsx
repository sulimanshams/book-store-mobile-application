import { StyleSheet, Text, View , Image, TouchableOpacity } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Feather from '@expo/vector-icons/Feather';


interface BookProps {
    bookName :string,
    authorName:string,
    price:string,
    image:string
}


const BookCard : React.FC<BookProps> = ({bookName , authorName , price , image}) => {
    return (
        <View style={styles.container}>
            
            {/* image section */}

            <Image  
              source={{ uri: image }}
              style={styles.coverImage}
            />

            {/* Details Section */}
            <View  style={styles.details}>
                    <Text style={styles.bookName}>{bookName}</Text>
                    <Text style={styles.authorName}>{authorName}</Text>
                    <Text style={styles.price}>{price}</Text>


            </View>

            {/* Delete and Edit Buttons */}

            <View style={styles.buttons}>
                <TouchableOpacity style={styles.circleButton}>
                        <MaterialIcons name="delete" size={24} color="black" />
                </TouchableOpacity>
                 <TouchableOpacity style={styles.circleButton}>
                        <Feather name="edit" size={24} color="black" />
                 </TouchableOpacity>
            </View>

        </View>
    )
}



export default BookCard



const styles = StyleSheet.create({
        container:{
            flexDirection:"row",
            backgroundColor:"#fff",
            borderRadius:10,
            padding:10,
            shadowColor:"#000",
            shadowOffset:{width:0 , height:2},
            shadowOpacity:1,
            shadowRadius:4,
            elevation:3,
            margin:10,
            width:380
        },

        coverImage:{
            height:120,
            width:"25%",
            borderRadius:8,
            resizeMode:"stretch"
        } ,

        details:{
            flex:1,
            marginHorizontal:10,
            marginTop:10
        },
        bookName:{
                fontSize:16,
                fontWeight:"bold",
                color:"#000",
                marginVertical:3
        },
        authorName:{
            fontSize:14,
            color:"#888"
        },
        price:{
            fontSize:16,
            fontWeight:"bold",
            color:"#25a"
        },
        buttons:{
                flexDirection:"row",
                alignItems:"center"
        },
        circleButton:{
            height:40,
            width:40,
            borderRadius:20,
            backgroundColor:"#eee",
            justifyContent:"center",
            marginStart:10,
            alignItems:"center"
        }
})