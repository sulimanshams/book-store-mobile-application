import axios from "axios";



const endpointURL = "https://6b2ea096e8db50601fe22a21.mockapi.io/books";

 export const getListOfBooks = async ({onSucces , onError}) => {
    try {
      const response = await axios.get(endpointURL);
      setBookList(response.data);
      onSucces && onSucces(response.data);
    } catch (error) {
      console.log(error);
      onError && onError(error);
    }
  };

 export const getBooksById = async ({onSucces , onError}) => {
    try {
      const response = await axios.get(`${endpointURL}/id`);
      onSucces && onSucces(response.data);
    } catch (error) {
      console.log("An error Occurred", error);
      onError && onError(error)
    }
  };

 export const deleteBookById = async ({onSucces , onError}) => {
    try {
      const respons = await axios.delete(`${endpointURL}/id`);
      onSucces && onSucces(response.data);
    } catch (error) {
      console.log(error);
      onError && onError(error);
    }
  };

 export const createBook = async ({onSucces , onError}) => {
    try {
      const request = await axios.post(endpointURL, {
        name_of_author: "",
        cover: "",
        price_of_book: 0,
        email_of_seller: "",
      });
      onSucces && onSucces(response.data);
    } catch (error) {
      console.log(error);
      onError && onError(error);
    }
  };

 export const updateBook = async ({onSucces , onError}) => {
    try {
      const request = await axios.put(`${endpointURL}/id`, {
        name_of_author: "",
        cover: "",
        price_of_book: 0,
        email_of_seller: "",
      });
      onSucces && onSucces(response.data);
    } catch (error) {
      console.log(error);
      onError && onError(error);
    }
  };