import React from "react";
import { SafeAreaView, Text, View } from "react-native";
import BookCard from "../components/BookCard";


const HomeScreen = () => {
   return (
       <SafeAreaView>
           <BookCard />
           <BookCard />
           <BookCard />
           <BookCard />
       </SafeAreaView>
   )
}


export default HomeScreen;