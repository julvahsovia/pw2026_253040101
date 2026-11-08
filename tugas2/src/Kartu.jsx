
function Kartu({ judul, aksi, children }) {
  return (
    <section className="kartu">
      <header className="kartu-kepala">
        <h2>{judul}</h2>
        {aksi}
      </header>
      {children}
    </section>
  );
}

export default Kartu;
