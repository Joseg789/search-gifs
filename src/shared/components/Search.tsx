import { useEffect, useState } from "react";

type Props = {
  placeholder?: string;
  OnQuery: (search: string) => void; // funcion que recibe como prop el componente padre GifsApp
};
// los valores por defecto de las props se asignan en la desestructuracion
// en este caso el placeholder por defecto es "Buscar" si no se pasa ningun valor al componente
function Search({ placeholder = "Buscar", OnQuery }: Props) {
  const [query, setQuery] = useState("");

  // useEffect para monitorear los cambios en el estado query y hacer algo cuando cambie el estado query
  useEffect(() => {
    //!LOS EFECTOS SON ASINCRONOS Y SOLO DEBEN REALIZAR UNA FUNCION ESPECIFICA// UNA TAREA PUNTUAL
    //!UN EFECTO ES UNA FUNCION QUE SE EJECUTA CUANDO EL COMPONENTE SE MONTA, ACTUALIZA O DESMONTA
    // cada vez que cambie el estado query se ejecuta este efecto
    //debounce manual para evitar hacer muchas peticiones a la API cuando el usuario escribe

    const timeoutId = setTimeout(() => {
      OnQuery(query); // llamamos a la funcion OnQuery que nos pasan como prop desde el componente padre GifsApp PARA HACER LA BUSQUEDA
    }, 700); // esperamos 700ms para ejecutar la funcion OnQuery

    //RETORNOS DE LOS EFECTOS // ! SE EJECUTA CUANDO EL COMPONENTE SE DESMONTA O ANTES DE QUE SE EJECUTE EL EFECTO DE NUEVO
    return () => {
      //esta funcion se ejecuta cuando el componente se desmonta
      // o antes de que se ejecute el efecto de nuevo
      clearTimeout(timeoutId); // limpiamos el timeout para evitar que se ejecute la funcion OnQuery si el usuario sigue escribiendo
      //!HAREMOS LA LIMPIEZA DE EVENTOS O SUBSCRIPCIONES AQUI SI FUERA NECESARIO
    };
    // el segundo parametro es un array de dependencias
    // el efecto se ejecuta cuando alguna de las dependencias cambia
    // en este caso solo tenemos una dependencia que es el estado query
  }, [query, OnQuery]);

  //funcion para manejar la busqueda con el clik del boton Buscar
  const handleSearch = () => {
    OnQuery(query); // llamamos a la funcion OnQuery que nos pasan como prop desde el componente padre GifsApp
    //limpiamos el input
    setQuery(""); // limpiamos el estado query que a su vez limpia el input porque es un input controlado
  };

  //funcion para manejar la busqueda al presionar enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // e.preventDefault(); // evitamos el comportamiento por defecto del enter
      handleSearch(); // llamamos a la funcion handleSearch para hacer la busqueda y limpiar el input
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        //input controlado por eso usamos el estado query y lo pasamaos al value para que react lo maneje

        value={query}
        onChange={(e) => setQuery(e.target.value)}
        //oneKeyDown sirve para saber cuando una persona presiono una tecla
        //en este caso si presiona enter se ejecuta la busqueda llamando a la funcion handleSearch
        onKeyDown={handleKeyDown}
      />
      {<button onClick={handleSearch}>Buscar</button>}
    </div>
  );
}

export default Search;
