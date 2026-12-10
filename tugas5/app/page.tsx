import { tambahTugas, ambilTugas, ubahTugas, hapusTugas } from "./actions";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const keyword = params.q || "";

  const semuaTugas = await ambilTugas("");
  const daftarTugas = keyword ? await ambilTugas(keyword) : semuaTugas;

  const totalTugas = semuaTugas.length;
  const tugasSelesai = semuaTugas.filter((tugas) => tugas.isCompleted).length;
  const tugasBelumSelesai = totalTugas - tugasSelesai;

  return (
    <main className="dashboard">
      <nav className="topbar">
        <div className="brand">
          <div className="brand-icon">✓</div>
          <div>
            <h1>TaskFlow</h1>
            <p>Student Task Manager</p>
          </div>
        </div>

        <span className="topbar-caption">Organize your daily activities</span>
      </nav>

      <div className="dashboard-content">
        <section className="form-panel">
          <div className="panel-heading">
            <div>
              <span className="section-label">TASK MANAGEMENT</span>
              <h2>Add New Task</h2>
              <p>Tambahkan tugas baru kamu di sini.</p>
            </div>
            <div className="heading-icon">＋</div>
          </div>

          <form action={tambahTugas} className="task-form">
            <label htmlFor="title">Judul Tugas</label>
            <input id="title" name="title" type="text" placeholder="Masukkan judul tugas" required />

            <label htmlFor="description">Deskripsi</label>
            <textarea id="description" name="description" placeholder="Tuliskan deskripsi tugas..." rows={4} />

            <label htmlFor="dueDate">Tanggal Deadline</label>
            <input id="dueDate" name="dueDate" type="date" required />

            <button type="submit" className="primary-button">
              + Tambahkan Tugas
            </button>
          </form>
        </section>

        <section className="content-panel">
          <header className="welcome">
            <div>
              <span className="section-label">YOUR WORKSPACE</span>
              <h2>Halo, Mahasiswa! 👋</h2>
              <p>Kelola semua tugas kuliahmu dengan lebih teratur.</p>
            </div>
          </header>

          <section className="statistics">
            <div className="stat-card total">
              <span>Total Tugas</span>
              <h3>{totalTugas}</h3>
              <p>Semua tugas</p>
            </div>

            <div className="stat-card completed">
              <span>Selesai</span>
              <h3>{tugasSelesai}</h3>
              <p>Tugas terselesaikan</p>
            </div>

            <div className="stat-card pending">
              <span>Belum Selesai</span>
              <h3>{tugasBelumSelesai}</h3>
              <p>Tugas yang tersisa</p>
            </div>
          </section>

          <section className="list-panel">
            <div className="list-header">
              <div>
                <span className="section-label">TASK LIST</span>
                <h2>Daftar Tugas</h2>
              </div>
            </div>

            <form method="GET" className="search-form">
              <input type="text" name="q" defaultValue={keyword} placeholder="Cari tugas berdasarkan judul..." />
              <button type="submit">Cari</button>
              {keyword && (
                <a href="/" className="reset-search">
                  Reset
                </a>
              )}
            </form>

            {daftarTugas.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>Belum ada tugas</h3>
                <p>{keyword ? "Tugas yang kamu cari tidak ditemukan." : "Tambahkan tugas pertamamu melalui formulir."}</p>
              </div>
            ) : (
              <div className="task-list">
                {daftarTugas.map((tugas) => (
                  <article className="task-card" key={tugas.id}>
                    <div className="task-information">
                      <div className="task-title-row">
                        <h3>{tugas.title}</h3>

                        <span className={tugas.isCompleted ? "status-badge status-done" : "status-badge status-pending"}>{tugas.isCompleted ? "Selesai" : "Belum Selesai"}</span>
                      </div>

                      <p className="task-description">{tugas.description || "Tidak ada deskripsi."}</p>

                      <p className="task-date">
                        Deadline:{" "}
                        {new Date(tugas.dueDate).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="task-actions">
                      <form action={ubahTugas} className="edit-form">
                        <input type="hidden" name="id" value={tugas.id} />

                        <input type="hidden" name="title" value={tugas.title} />

                        <input type="hidden" name="description" value={tugas.description || ""} />

                        <input type="hidden" name="dueDate" value={new Date(tugas.dueDate).toISOString().slice(0, 10)} />

                        <input type="hidden" name="isCompleted" value={String(!tugas.isCompleted)} />

                        <button type="submit" className="secondary-button">
                          {tugas.isCompleted ? "Batalkan Selesai" : "Tandai Selesai"}
                        </button>
                      </form>

                      <form action={hapusTugas}>
                        <input type="hidden" name="id" value={tugas.id} />
                        <button type="submit" className="delete-button">
                          Hapus
                        </button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </div>

      <footer className="footer">TaskFlow — Student Task Manager</footer>
    </main>
  );
}
