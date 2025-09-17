type Props = {
  searches?: string[];
  handleClick: (search: string) => void;
};

function PreviousSearch({ searches = [], handleClick }: Props) {
  return (
    <div className="previous-searches">
      <h2>Busquedas Previas</h2>
      <ul className="previous-searches-list">
        {searches.map((search) => (
          //llamamos a la funcion handleClick con el valor de search handleClick(search) la pasamos desde el componente padre GifsApp
          //los componentes hijos no deben manejar estados, solo el componente padre
          //los componentes hijos pueden recibir funciones como props para comunicarse con el componente padre
          <li key={search + Math.random()} onClick={() => handleClick(search)}>
            {search}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default PreviousSearch;
