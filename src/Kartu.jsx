// src/Kartu.jsx - komponen pembungkus (props children), dipakai di kedua halaman
function Kartu({ judul, children }) {
  return (
    <section className="kartu">
      <h2>{judul}</h2>
      {children}
    </section>
  );
}

export default Kartu;
