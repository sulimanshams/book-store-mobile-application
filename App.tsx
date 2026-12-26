import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  const [bookList, setBookList] = useState([]);
  const endpointURL = "https://6b2ea096e8db50601fe22a21.mockapi.io/books";

  const getListOfBooks = async () => {
    try {
      const response = await axios.get(endpointURL);
      setBookList(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getBooksById = async () => {
    try {
      const response = await axios.get(`${endpointURL}/id`);
    } catch (error) {
      console.log("An error Occurred", error);
    }
  };

  const deleteBookById = async () => {
    try {
      const respons = await axios.delete(`${endpointURL}/id`);
    } catch (error) {
      console.log(error);
    }
  };

  const createBook = async () => {
    try {
      const request = await axios.post(endpointURL, {
        name_of_author: "",
        cover: "",
        price_of_book: 0,
        email_of_seller: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const updateBook = async () => {
    try {
      const request = await axios.put(`${endpointURL}/id`, {
        name_of_author: "",
        cover: "",
        price_of_book: 0,
        email_of_seller: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
