type Props = { title?: string; description?: string };

function Header({ title, description }: Props) {
  return (
    <div className="content-center">
      {/* header */}
      <h1>{title}</h1>
      {/* como la descripcion es opcional, solo se renderiza si existe */}
      {description && <p>{description}</p>}
    </div>
  );
}

export default Header;
