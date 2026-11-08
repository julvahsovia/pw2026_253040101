
type KartuProfilProps = {
  nama: string;
  npm: string;
  kelas: string;
  status: string;
  fotoUrl: string;
};

function KartuProfil({
  nama,
  npm,
  kelas,
  status,
  fotoUrl
}: KartuProfilProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px',
      backgroundColor: '#F8F9FA',
      borderRadius: '8px'
    }}>
      <img
        src={fotoUrl}
        alt="Foto profil"
        width="80"
        height="80"
        style={{ borderRadius: '50%' }}
      />

      <div>
        <h3>{nama}</h3>
        <p>NPM: {npm}</p>
        <p>Kelas: {kelas}</p>
        <p>Status: {status}</p>
      </div>
    </div>
  );
}

export default KartuProfil;
