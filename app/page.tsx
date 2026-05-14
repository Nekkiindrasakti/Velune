const genres = ["Romance", "Kehidupan"];

const novels = [
  {
    id: 1,
    title: "Cinta Di Kota Hujan",
    genre: "Romance",
    description:
      "Kisah dua orang yang dipertemukan kembali setelah bertahun-tahun berpisah.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop",
    chapters: 12,
  },
  {
    id: 2,
    title: "Hidup Seadanya",
    genre: "Kehidupan",
    description:
      "Cerita tentang perjuangan hidup, keluarga, dan impian seorang remaja.",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop",
    chapters: 8,
  },
];

export default function NovelWebsite() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-72 bg-blue-950 border-r border-white/10 p-6 hidden md:block sticky top-0 h-screen overflow-y-auto">
        <h1 className="text-3xl font-black text-white mb-8">
          NekkiNovel
        </h1>

        <div>
          <h2 className="text-lg font-bold mb-4 text-blue-300">
            Genre Novel
          </h2>

          <div className="flex flex-col gap-3">
            {genres.map((genre, index) => (
              <button
                key={index}
                className="bg-white/10 hover:bg-blue-500 transition px-4 py-3 rounded-2xl text-left"
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 bg-white/5 border border-dashed border-blue-400 rounded-3xl p-5 text-center text-gray-300">
          Space Iklan
          <p className="text-sm mt-2 text-gray-400">
            Tempat Google AdSense / sponsor.
          </p>
        </div>

        <div className="mt-10 text-sm text-gray-400 leading-relaxed">
          <p>Admin website:</p>
          <p className="text-white font-semibold">Nekki Indra Sakti</p>
          <p>@nekkiindra</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-blue-950 to-black px-6 py-20 border-b border-white/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black leading-tight max-w-4xl">
              Website Novel
              <span className="text-blue-400"> Milik Nekki</span>
            </h2>

            <p className="mt-6 max-w-2xl text-gray-300 text-lg leading-relaxed">
              Tempat membaca cerita original dengan tema romance dan
              kehidupan. Semua cerita di website ini hanya diupload oleh
              admin website.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <button className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-2xl font-semibold shadow-lg">
                Baca Novel
              </button>

              <button className="border border-white/20 hover:border-blue-400 transition px-6 py-3 rounded-2xl">
                Novel Terbaru
              </button>
            </div>
          </div>
        </section>

        {/* Ad Banner */}
        <section className="px-6 py-8 bg-black">
          <div className="max-w-6xl mx-auto bg-white/5 border border-dashed border-blue-400 rounded-3xl p-8 text-center text-gray-300">
            Banner Iklan
            <p className="text-sm mt-2 text-gray-500">
              Bisa dipasang Google AdSense atau sponsor.
            </p>
          </div>
        </section>

        {/* Novel List */}
        <section className="px-6 py-14">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
              <h3 className="text-4xl font-black">Daftar Novel</h3>

              <input
                type="text"
                placeholder="Cari novel..."
                className="bg-white/10 border border-white/10 px-5 py-3 rounded-2xl outline-none focus:border-blue-400"
              />
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
              {novels.map((novel) => (
                <div
                  key={novel.id}
                  className="bg-blue-950/20 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition duration-300 shadow-2xl"
                >
                  <img
                    src={novel.image}
                    alt={novel.title}
                    className="w-full h-72 object-cover"
                  />

                  <div className="p-6">
                    <div className="text-blue-400 text-sm mb-2 font-semibold">
                      {novel.genre}
                    </div>

                    <h4 className="text-3xl font-black mb-3">
                      {novel.title}
                    </h4>

                    <p className="text-gray-300 leading-relaxed text-sm">
                      {novel.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between text-sm text-gray-400">
                      <span>{novel.chapters} Chapter</span>
                      <span>Admin Upload Only</span>
                    </div>

                    <button className="mt-6 w-full bg-blue-500 hover:bg-blue-600 transition py-3 rounded-2xl font-bold">
                      Baca Sekarang
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Information */}
        <section className="px-6 py-20 bg-blue-950/20 border-y border-white/10">
          <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-4xl font-black mb-8">
              Tentang Website Ini
            </h3>

            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
              Website ini dibuat khusus untuk membagikan cerita original karya
              Nekki Indra Sakti. Pengunjung hanya bisa membaca novel dan tidak
              dapat mengupload cerita sendiri.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-12 text-center border-t border-white/10 bg-black">
          <h4 className="text-2xl font-black text-white mb-3">
            NekkiNovel
          </h4>

          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Semua cerita dan konten di website ini merupakan karya milik Nekki
            Indra Sakti.
          </p>

          <div className="mt-6 text-gray-500 text-sm">
            © 2026 Nekki Indra Sakti — Instagram: @nekkiindra
          </div>
        </footer>
      </main>
    </div>
  );
}

/*
========================================================
CARA EDIT WEBSITE DI MASA DEPAN
========================================================

1. TAMBAH GENRE
Edit bagian ini:

const genres = ["Romance", "Kehidupan"];

Contoh:

const genres = [
  "Romance",
  "Kehidupan",
  "Fantasy",
  "Action",
  "Horor"
];

========================================================

2. TAMBAH NOVEL
Edit bagian const novels = []

Copy salah satu object lalu ganti isinya.

========================================================

3. GANTI WARNA WEBSITE
Cari class:

bg-blue-950
bg-blue-500
text-blue-400

Lalu ganti warnanya.

========================================================

4. TAMBAH IKLAN
Cari tulisan:

Banner Iklan
atau
Space Iklan

Lalu tempel kode Google AdSense.

========================================================

5. WEBSITE INI KHUSUS ADMIN
Tidak ada fitur upload untuk user.
Hanya admin yang edit coding website.

========================================================
*/
