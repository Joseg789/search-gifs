import type { Gif } from "../../gif.interface";

type Props = {
  gifs: Gif[];
};

//TAMBIEN SE PUEDE USAR LOS FUNCIONAL COMPONENTS
// este componente sera el que contenga toda la aplicacion
// y desde aqui se iran llamando los demas componentes
// en este caso no recibe props, pero si las recibiera se tiparian en el type Props
//EJEMPLO
//export const Gifs: React.FC<Props> = ({ gifs }) => { ... } // otra forma de definir un componente funcional

function Gifs({ gifs }: Props) {
  return (
    <div className="gifs-container">
      {gifs.map((gif) => (
        <div className="gif-card" key={gif.id + gif.title + Math.random()}>
          <img src={gif.url} alt={gif.title} />
          <h3>{gif.title}</h3>
          <p>
            {gif.width} x {gif.height} (1.5mb)
          </p>
        </div>
      ))}
    </div>
  );
}

export default Gifs;
