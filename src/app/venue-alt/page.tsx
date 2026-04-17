export default function VenueAlt() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fa]/80 backdrop-blur-xl flex items-center justify-between px-6 py-4 shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
        <button className="active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined text-[#451ebb]">arrow_back</span>
        </button>
        <h1 className="font-headline tracking-tight font-bold text-[#451ebb]">Elite Padel Club</h1>
        <button className="active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined text-[#451ebb]">favorite</span>
        </button>
      </header>

      <main className="pb-32">
        {/* Hero Section */}
        <section className="relative h-[397px] w-full overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5hThylKc7gfmW0cMc_btnPGcE_zlWlMhlgdQLpmeC76Q0pNLMwkAUOWpsIK2IqB3d58nezVc8kEY0Ip9gNp1b9LS8aZI-8fLeo4cCKrN9w-Zwk_lGfPhrAFkMwADmlttCM9E_-pRzESmitkKsAee2exF9UrhUMpiiUVzdPnhP49UFvg6g7jg9rmuBIPvrM731AXnUU18mHqDI5TsPwHUcMAlwi4n4CiqYpcpPfLL2RZB1ZMYpeD-EVULund-d1wDkxH9GLUHKVIrj"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <span className="inline-block px-3 py-1 mb-2 rounded-full bg-primary text-on-primary text-[10px] uppercase font-bold tracking-widest font-label">
              Tersedia Hari Ini
            </span>
            <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">Elite Padel Club</h2>
          </div>
        </section>

        {/* Content Overlay */}
        <div className="px-6 -mt-4 relative z-10">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-primary font-bold text-xl">Rp 250.000 <span className="text-on-surface-variant font-normal text-sm">/jam</span></p>
              </div>
              <div className="flex items-center gap-1 bg-surface-container-low px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-tertiary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-bold text-sm">4.9</span>
                <span className="text-on-surface-variant text-xs">(128)</span>
              </div>
            </div>

            {/* Bento Info Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary">sports_tennis</span>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase font-label tracking-wider">Kapasitas</p>
                  <p className="font-bold">4 Lapangan</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary">ac_unit</span>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase font-label tracking-wider">Fasilitas</p>
                  <p className="font-bold">Full AC</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary">shower</span>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase font-label tracking-wider">Kamar Mandi</p>
                  <p className="font-bold">Shower Box</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary">local_parking</span>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase font-label tracking-wider">Area</p>
                  <p className="font-bold">Parkir Luas</p>
                </div>
              </div>
            </div>

            {/* Interactive Calendar Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-headline font-bold text-lg">Pilih Jadwal</h3>
                <p className="text-primary text-sm font-medium">Oktober 2023</p>
              </div>

              {/* Date Selector */}
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-2xl bg-primary text-on-primary">
                  <span className="text-[10px] font-label uppercase tracking-tighter">Sen</span>
                  <span className="text-lg font-bold">23</span>
                </div>
                <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-2xl bg-surface-container-high text-on-surface">
                  <span className="text-[10px] font-label uppercase tracking-tighter">Sel</span>
                  <span className="text-lg font-bold">24</span>
                </div>
                <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-2xl bg-surface-container-high text-on-surface">
                  <span className="text-[10px] font-label uppercase tracking-tighter">Rab</span>
                  <span className="text-lg font-bold">25</span>
                </div>
                <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-2xl bg-surface-container-high text-on-surface">
                  <span className="text-[10px] font-label uppercase tracking-tighter">Kam</span>
                  <span className="text-lg font-bold">26</span>
                </div>
                <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-2xl bg-surface-container-high text-on-surface">
                  <span className="text-[10px] font-label uppercase tracking-tighter">Jum</span>
                  <span className="text-lg font-bold">27</span>
                </div>
              </div>

              {/* Time Slots */}
              <div className="mt-6">
                <p className="text-on-surface-variant text-sm mb-4">Sesi Tersedia</p>
                <div className="grid grid-cols-3 gap-2">
                  <button className="py-3 rounded-lg border border-primary/20 bg-primary/5 text-primary font-bold text-sm">08:00</button>
                  <button className="py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-medium text-sm">09:00</button>
                  <button className="py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-medium text-sm">10:00</button>
                  <button className="py-3 rounded-lg bg-surface-container text-on-surface-variant/40 font-medium text-sm line-through" disabled>11:00</button>
                  <button className="py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-medium text-sm">16:00</button>
                  <button className="py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-medium text-sm">17:00</button>
                </div>
              </div>
            </div>

            {/* Location Preview */}
            <div className="mb-2">
              <h3 className="font-headline font-bold text-lg mb-4">Lokasi</h3>
              <div className="h-48 w-full rounded-xl overflow-hidden relative group">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrWMzNf9-STOzsG79395KJWQH5h_Q2J4l2gLODj4CfEtIWNxOIstxBZHaNu62P5z5mrwUnbu9abx0mMbfbGSfyRQ5QADt22reF4I-sHrjWB0-h7uN3Z_gV7NEyTA8jkkb06ziBSnXpuLGT-lEi_KoVkyH6PWDlbWdPUK4xMwE3KtqCZ2rDqQKRrBpRgjiGZnlJqhEv10vvO_FIslqbwZK7x8RdK4l2eDDjtClSKMGIZYKZOcAhdVZvToJPImcv9Cp1OxBADm4yK1l-"
                />
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                  <div className="bg-surface-container-lowest p-3 rounded-full shadow-lg">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-on-surface-variant flex items-start gap-2">
                <span className="material-symbols-outlined text-sm mt-0.5">place</span>
                Jl. Mega Kuningan Barat No.12, Jakarta Selatan
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Booking Bar */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-[#f8f9fa]/90 backdrop-blur-xl px-6 py-6 shadow-[0px_-8px_24px_rgba(25,28,29,0.04)] rounded-t-[1.5rem]">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-on-surface-variant uppercase font-label tracking-widest">Total Estimasi</span>
            <span className="text-xl font-headline font-extrabold text-on-surface">Rp 250.000</span>
          </div>
          <button className="flex-1 bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 px-8 rounded-full font-bold active:scale-95 transition-transform duration-200 shadow-lg shadow-primary/20">
            Pesan Sekarang
          </button>
        </div>
      </footer>
    </>
  );
}
