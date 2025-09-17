import Gifs from "./gifs/components/Gifs";
import PreviousSearch from "./gifs/components/PreviousSearch";
import Header from "./shared/components/Header";
import Search from "./shared/components/Search";
import useGifs from "./gifs/hooks/useGifs";
type Props = {};
// cuando creemos una aplicacion es buena practica crear un primer componente con el nombre de la app

function GifsApp({}: Props) {
  //usamos nuestro custom hook useGifs y desestructuramos sus valores
  const { gifs, previousSearches, handleClick, handleSearch } = useGifs();

  return (
    <>
      {/* Header */}
      <Header
        title="Buscador De Gifs"
        description="Descubre los mejores gifs y Compartelos!!!"
      />
      {/* Search */}
      <Search placeholder="Buscar gifs..." OnQuery={handleSearch} />
      {/* Busquedas previas */}
      <PreviousSearch searches={previousSearches} handleClick={handleClick} />

      {/* Listado de Gifs
        LE PASAMOS EL ARREGLO DE GIFS */}
      <Gifs gifs={gifs} />
      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "1rem 0" }}>
        <p>
          Hecho por Jose Sanchez
          <a
            href="https://github.com/Joseg789"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buscame en GitHub
          </a>
        </p>
      </footer>
    </>
  );
}

export default GifsApp;
