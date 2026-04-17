import BottomNavBar from '@/components/BottomNavBar';

export default function HomeAlt() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fa]/80 backdrop-blur-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)] no-border tonal-shift-surface-low flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-on-surface-variant active:scale-95 transition-transform duration-200">menu</span>
          <h1 className="font-headline text-2xl font-extrabold tracking-tighter text-[#451ebb]">Reserveo</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary-container/20 flex items-center justify-center overflow-hidden active:scale-95 transition-transform duration-200">
          <img
            alt="Profil Pengguna"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvYCCEdOp2eG0emyoJbChB8fE4dRnYVes7_o755fKLYbqi3kn-7SCCmAMibXMRug4ebwG5Kr3ER1UrbAHkXT3o7y_893gF7ctwK9BxauluZS5f6SQ5tzE9Wi0o1ECw7Me7E_u8aTr1LMviNjZriqPQD05gUo2xNSxgUIu9My-w3tDrQwf7o2c-MuPFQ2YsEqucbBCJZUzwA1njg167dPe2DahMTFnnQwghMNzHxi8Ztt8phkM4bko2IvkxCe64wMbP9v5GXqlJAX_Y"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
        {/* Hero Search Section */}
        <section className="mb-10">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight leading-[1.1] mb-6 text-on-surface">
            Temukan <br/><span className="text-primary">Ruang</span> Idealmu.
          </h2>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input
              className="w-full h-16 pl-12 pr-6 rounded-xl border-none bg-surface-container-lowest shadow-sm text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Cari venue atau aktivitas..."
              type="text"
            />
          </div>
        </section>

        {/* Category Chips */}
        <section className="mb-10 -mx-6">
          <div className="flex gap-3 overflow-x-auto px-6 pb-2 hide-scrollbar">
            <div className="flex-none px-6 py-3 rounded-full bg-on-secondary-fixed text-on-secondary-fixed-variant font-medium text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
              <span className="font-label uppercase tracking-[0.05em] text-[10px]">Populer</span>
            </div>
            <div className="flex-none px-6 py-3 rounded-full bg-surface-container-high text-on-surface-variant font-medium text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-[18px]">sports_tennis</span>
              <span className="font-label uppercase tracking-[0.05em] text-[10px]">Olahraga</span>
            </div>
            <div className="flex-none px-6 py-3 rounded-full bg-surface-container-high text-on-surface-variant font-medium text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-[18px]">music_note</span>
              <span className="font-label uppercase tracking-[0.05em] text-[10px]">Musik</span>
            </div>
            <div className="flex-none px-6 py-3 rounded-full bg-surface-container-high text-on-surface-variant font-medium text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined text-[18px]">favorite</span>
              <span className="font-label uppercase tracking-[0.05em] text-[10px]">Wedding</span>
            </div>
          </div>
        </section>

        {/* Featured Section: Bento Style */}
        <section className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h3 className="font-headline text-xl font-bold text-on-surface">Rekomendasi Utama</h3>
              <p className="text-on-surface-variant text-sm">Kurasi terbaik untuk akhir pekanmu</p>
            </div>
            <button className="text-primary font-bold text-sm font-label uppercase tracking-wider">Lihat Semua</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Padel Card */}
            <div className="group relative bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_24px_rgba(25,28,29,0.04)] active:scale-[0.98] transition-transform duration-200">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  alt="Arena Padel Modern"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIkEdfRN1KggPbDYWzrO4osRrIhp_wHaQB3rffWDvQvrz9FNFvB9RBAQZyR7AfG3_cYWvEiRWAntG0PsQVUaidVdMnZMF3kmvRiSB3EIHA89idJK78cnMxSvZqqdDFXhz-5UdcbB-Dz5q-TCGBXx0zwg9WMv2BBIuFwoythZxKwgyVHJZ1BmiiBP2ncc09M3Rpp-1wztwskAlfeoVFn39xgHEyotZVgnmKlf8GkGHI6gs0Hgyz9Ay6aapPq_erPVs0A_RuOb85wASi"
                />
              </div>
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-tertiary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="text-xs font-bold text-on-surface">4.9</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline text-lg font-bold text-on-surface">Epic Padel Club</h4>
                  <span className="bg-primary-container/10 text-primary-container px-2 py-1 rounded text-[10px] font-bold font-label uppercase">Olahraga</span>
                </div>
                <p className="text-on-surface-variant text-sm mb-4">Lapangan padel premium dengan fasilitas internasional di Jakarta Selatan.</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold text-lg tracking-tight">Rp250.000<span className="text-xs text-on-surface-variant font-normal">/jam</span></span>
                  <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider shadow-lg shadow-primary/20">Pesan</button>
                </div>
              </div>
            </div>

            {/* Music Studio Card */}
            <div className="group relative bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_24px_rgba(25,28,29,0.04)] active:scale-[0.98] transition-transform duration-200">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  alt="Studio Musik Profesional"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBC6n0KBL7R77MLt2Gi9niqBDPYm1lVsOOGMBN6sGXoxQxJ8dnCHrCbS_1Dr61sULmAgYhCEgEgMXhyvY7xhvwI1BsQTUV48DeXacINsdwVSFmft34WZlZkiHwytfl8mnf9tIAvzUPW4CScYXaUsnf7ffoBtWsutilygu6s7uJmsQw12OWhLd4x1slOVZ5GAr8Rc12KK_XaL1Ae5CIY069FyMFKPqZh7cdJrl8cVUAQmjHePDloOEnqaLpb3jErScL1YH5mggx87-q"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline text-lg font-bold text-on-surface">Harmony Sound Lab</h4>
                  <span className="bg-primary-container/10 text-primary-container px-2 py-1 rounded text-[10px] font-bold font-label uppercase">Musik</span>
                </div>
                <p className="text-on-surface-variant text-sm mb-4">Studio rekaman dan latihan dengan akustik sempurna &amp; peralatan vintage.</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold text-lg tracking-tight">Rp150.000<span className="text-xs text-on-surface-variant font-normal">/jam</span></span>
                  <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider shadow-lg shadow-primary/20">Pesan</button>
                </div>
              </div>
            </div>

            {/* Wedding Venue Card */}
            <div className="group relative bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_24px_rgba(25,28,29,0.04)] active:scale-[0.98] transition-transform duration-200">
              <div className="aspect-[16/9] md:aspect-[4/5] w-full overflow-hidden">
                <img
                  alt="Venue Pernikahan Mewah"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCuvYhI4vIyC4Mcwdj4synJCwEaMiWDkCbMyJQshkvNEDOawtYe2USVMA_al0oovIQ44GI75ue06EYQF1YOojyYIw2TB_gQXdEC5IhMz4_jG0hqi0BYTL1BcJneT4ciXYijlYaX6D6xE8hXU8pGiAyrHOlnCz0esHl3qZmbvBgMS3TnDgfH-eRjeJzoByQVJ-o2vXMsLL0bUcHAzhnTgCflin0VCHkhrymb3P1tJ3jH93crzaFCcnm4PJs72yu0lPyBxMPGUoAM4im"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline text-lg font-bold text-on-surface">The Glass House</h4>
                  <span className="bg-tertiary/10 text-tertiary px-2 py-1 rounded text-[10px] font-bold font-label uppercase">Wedding</span>
                </div>
                <p className="text-on-surface-variant text-sm mb-4">Venue kaca ikonik dengan pemandangan taman asri untuk momen spesial.</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold text-lg tracking-tight">Rp15.000.000<span className="text-xs text-on-surface-variant font-normal">/sesi</span></span>
                  <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-label text-xs font-bold uppercase tracking-wider shadow-lg shadow-primary/20">Pesan</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="mb-12">
          <div className="relative bg-primary-container rounded-xl p-8 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <span className="text-on-primary-container text-[10px] font-bold font-label uppercase tracking-widest mb-2 block">Promo Terbatas</span>
              <h3 className="font-headline text-2xl font-extrabold text-on-primary mb-4 leading-tight">Dapatkan Diskon 20% <br/>Untuk Reservasi Pertama</h3>
              <button className="bg-on-primary text-primary px-6 py-3 rounded-full font-label text-xs font-bold uppercase tracking-wider">Gunakan Kode: HELLORESERVEO</button>
            </div>
          </div>
        </section>
      </main>

      <BottomNavBar />
    </>
  );
}
