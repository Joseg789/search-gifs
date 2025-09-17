import { useRef, useState } from "react";
import type { Gif } from "../../gif.interface";
import { getGifsByQuery } from "../actions/get-gifs-by-query.actions";

//manejo del cache de busquedas previas
//!RECORD ES UN TIPO DE DATO DE TYPESCRIPT QUE REPRESENTA UN OBJETO CUYAS PROPIEDADES SON DE UN TIPO ESPECIFICO Y SUS VALORES DE OTRO TIPO ESPECIFICO "string" Y "Gif[] por ejemplo"
//!EN ESTE CASO LAS PROPIEDADES SON STRINGS Y LOS VALORES SON ARREGLOS DE GIFS
//? ESTO NOS SIRVE PARA HACER UN CACHE DE LAS BUSQUEDAS PREVIAS Y ASI NO HACER LA MISMA PETICION A LA API SI EL USUARIO HACE CLICK EN UNA BUSQUEDA PREVIA
// const gifsCache: Record<string, Gif[]> = {}; //cache para almacenar los gifs de las busquedas previas
//!tiene que estar fuera del hook para que no se reinicie cada vez que se llama al hook o se renderiza el componente
//?ESTO ES UNA FORMA SIMPLE DE HACER UN CACHE EN MEMORIA, PERO NO ES UNA FORMA OPTIMA, YA QUE SI EL USUARIO RECARGA LA PAGINA SE PIERDE EL CACHE
//? PARA HACER UN CACHE MAS OPTIMO SE PUEDE USAR LOCALSTORAGE O INDEXEDDB
//? OTRA FORMA MAS AVANZADA ES USAR UNA LIBRERIA COMO SWR O REACT QUERY
//? useref TAMBIEN PUEDE SERVIR PARA ESTO, PERO NO ES LO MAS RECOMENDADO

function useGifs() {
  //useref se usa para crear una referencia mutable que persiste durante todo el ciclo de vida del componente y no causa re-renderizados cuando cambia su valor
  //record = {"string": QUE APUNTA A UN ARREGLO DE  Gif[]}   QUE  SERIAN LAS BUSQUEDAS PREVIAS Y LOS GIFS OBTENIDOS DE ESA BUSQUEDA
  const gifsCache = useRef<Record<string, Gif[]>>({}); //cache para almacenar los gifs de las busquedas previas
  //states de nuestra app
  const [gifs, setGifs] = useState<Gif[]>([]); //gifs obtenidos de la API
  //busquedas previas
  const [previousSearches, setPreviousSearches] = useState<string[]>([]);

  const handleClick = async (search: string) => {
    //cuando el usuario hace click en una busqueda previa hacemos la busqueda de nuevo
    //!PRIMERO VERIFICAMOS SI LA BUSQUEDA ESTA EN EL CACHE
    //!cache PARA ASI NO HACER LA PETICION A LA API DE NUEVO
    //current ES el valor actual de la referencia de gifsCache
    if (gifsCache.current[search]) {
      //si la busqueda esta en el cache la usamos
      setGifs(gifsCache.current[search]);
      return;
    }
    //!si la busqueda no esta en el cache
    //llamamos a la API para obtener los gifs
    //ademas hacemos la busqueda sin agregarla a las busquedas previas
    // porque ya existe en las busquedas previas y no queremos duplicados y no evaluamos que este vacia porque ya sabemos que no lo esta
    const gifs: Gif[] = await getGifsByQuery(search); //llamamos a la API para obtener los gifs
    setGifs(gifs); //agregamos los nuevos gifs al estado de gifs
  };
  //funcion para manejar la busqueda de gifs
  const handleSearch = async (query: string) => {
    query = query.trim().toLocaleLowerCase(); //eliminamos los espacios en blanco y convertimos a minusculas

    if (query.length === 0) return; //si la busqueda esta vacia no hacemos nada

    if (previousSearches.includes(query)) return; //si la busqueda ya existe en las busquedas previas no hacemos nada

    setPreviousSearches([query, ...previousSearches].splice(0, 8)); //agregamos la nueva busqueda al inicio del array y limitamos el array a 8 elementos

    const gifs = await getGifsByQuery(query); // //llamamos a la API para obtener los gifs

    setGifs(gifs); //agregamos los nuevos gifs al estado de gifs
    //!Guardamos en el cache la busqueda previa
    gifsCache.current[query] = gifs; //guardamos en el cache la busqueda previa
  };

  return {
    //primero las propiedades y luego las funciones por convención y orden
    gifs,
    previousSearches,
    handleClick,
    handleSearch,
  };
}

export default useGifs;
