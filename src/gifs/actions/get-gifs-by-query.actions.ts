// acciones para obtener los gifs por
//importamos axios
import type { GiphyResponse } from "../interfaces/giphy.response";
import type { Gif } from "../../gif.interface";
import { giphyApi } from "../api/gifApi";

export const getGifsByQuery = async (query: string): Promise<Gif[]> => {
  //   }
  //url de la peticion
  // const url = "https://api.giphy.com/v1/gifs";
  //hacer peticiones con fetch
  // const response = await fetch(url); //hacemos el fetch a la API de Giphy por defecto fetch usa el metodo GET
  // const data = await response.json(); // convertimos la respuesta a JSON
  //console.log(data);
  //devolvemos solo el array de gifs que esta dentro de data
  // return data.data; // data es la respuesta completa y data.data es el array de gifs
  //! ES MEJOR USAR AXIOS PARA HACER PETICIONES HTTP PORQUE TIENE MEJORES FUNCIONALIDADES Y ES MAS FACIL DE USAR QUE FETCH Y MAS ROBUSTO npm install axios

  //hacer peticiones con axios con nuestro cliente giphyApi que ya tiene la baseURL y los parametros comunes q es una instancia de axios
  const responseAxios = await giphyApi<GiphyResponse>("/search", {
    // parametros de la peticion
    params: {
      limit: 10, // numero de resultados a devolver
      q: query, // la busqueda
      api_key: import.meta.env.VITE_API_KEY, // la api key que esta en el archivo .env
    },
  }); //hacemos eL LLAMADO a la API de Giphy por defecto axios usa el metodo GET
  //MAPEAMOS LA RESPUESTA DE LA API AL TIPO DE DATO QUE USAMOS EN LA APLICACION Gif PARA TRANSFORMAR LA RESPUESTA DE LA API A NUESTRO TIPO DE DATO
  //!Y DE ESTA MANERA CONVERTIMOS LA RESPUESTA DE LA API EN UN ARREGLO DE GIFS QUE CUMPLE CON NUESTRA INTERFAZ Gif
  return responseAxios.data.data.map((gif) => ({
    id: gif.id,
    title: gif.title,
    url: gif.images.original.url,
    width: +gif.images.original.width, //convertimos a number
    height: +gif.images.original.height,
  })); // devolvemos solo el array de gifs que esta dentro de data y lo mapeamos a nuestro tipo gif
};
