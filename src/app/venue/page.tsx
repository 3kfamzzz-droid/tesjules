import TopAppBar from '@/components/TopAppBar';

export default function VenueDetails() {
  return (
    <>
      <TopAppBar showBackIcon={true} showMenuIcon={false} />
      <main className="pt-16 pb-32">
        {/* Hero Section: High Quality Image Bleed */}
        <section className="relative w-full h-[397px] md:h-[530px] overflow-hidden">
          <img
            alt="Venue Utama"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0wDuizt6Vr5BNyl1DcEQoEXBQrWxfMlx4LsnjV5Mb9UFwOs6uVHWB9nfIg62VjYlCn3PAGs_-v8mXL0o5tpkATldgCNqCCBcNZM1L-yZd7uRqmtm0qMu3c4v3WriMWgW4S2_9efIcrt7dhRWrFb3Tay1izteK09WbUMAmazDFqrPgmJqm0w_OXyrbtnX5mEo9YJj3_tRo_jAz3FvWDydU6BXbutP4o46AywY8cFCJsFXEG2Y2SMSTxbjN9rJFgQCrX0Mvt_MI7J6Z"
          />
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-surface to-transparent"></div>
        </section>

        {/* Content Canvas */}
        <div className="max-w-screen-xl mx-auto px-6 -mt-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Info Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Title & Overview Card */}
              <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="bg-primary-container text-on-primary-container text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">
                    Creative Space
                  </span>
                  <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    4.9 (120 Review)
                  </span>
                </div>
                <h2 className="text-4xl font-headline font-extrabold text-on-surface tracking-tight mb-2 leading-tight">
                  The Atrium: Modern Minimalist Studio
                </h2>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                  <span className="text-body-md font-medium">Kebayoran Baru, Jakarta Selatan</span>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-primary mb-2">groups</span>
                    <span className="text-label-md text-on-surface-variant uppercase tracking-widest block">
                      Kapasitas
                    </span>
                    <span className="font-bold text-lg">50 Orang</span>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-primary mb-2">square_foot</span>
                    <span className="text-label-md text-on-surface-variant uppercase tracking-widest block">Luas</span>
                    <span className="font-bold text-lg">120 m²</span>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-primary mb-2">payments</span>
                    <span className="text-label-md text-on-surface-variant uppercase tracking-widest block">Harga</span>
                    <span className="font-bold text-lg">Rp 250rb/j</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h3 className="text-xl font-headline font-bold text-on-surface">Deskripsi Ruangan</h3>
                <p className="text-on-surface-variant leading-relaxed text-body-md">
                  The Atrium adalah ruang kreatif serbaguna yang dirancang untuk menginspirasi kolaborasi dan produktivitas.
                  Dengan desain industrial-modern yang bersih dan pencahayaan alami yang melimpah dari jendela setinggi
                  langit-langit, ruangan ini sangat ideal untuk workshop, pemotretan, seminar kecil, hingga peluncuran
                  produk eksklusif. Lokasi strategis di jantung Jakarta Selatan memudahkan akses bagi tamu Anda.
                </p>
              </div>

              {/* Facilities Bento Grid */}
              <div className="space-y-4">
                <h3 className="text-xl font-headline font-bold text-on-surface">Fasilitas Unggulan</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col items-start gap-3 hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-primary text-3xl">wifi</span>
                    <span className="font-semibold text-sm">WiFi 500Mbps</span>
                  </div>
                  <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col items-start gap-3 hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-primary text-3xl">tv</span>
                    <span className="font-semibold text-sm">Proyektor 4K</span>
                  </div>
                  <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col items-start gap-3 hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-primary text-3xl">coffee</span>
                    <span className="font-semibold text-sm">Pantry &amp; Kopi</span>
                  </div>
                  <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col items-start gap-3 hover:shadow-md transition-shadow">
                    <span className="material-symbols-outlined text-primary text-3xl">ac_unit</span>
                    <span className="font-semibold text-sm">AC Central</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {/* Calendar / Slot Selector */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)] border border-outline-variant/15">
                  <h3 className="text-lg font-headline font-bold mb-6">Pilih Jadwal &amp; Slot</h3>

                  {/* Date Selector Horizontal */}
                  <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
                    <button className="flex-shrink-0 w-14 h-20 rounded-xl bg-primary text-on-primary flex flex-col items-center justify-center">
                      <span className="text-xs font-medium opacity-80">Sen</span>
                      <span className="text-xl font-bold">12</span>
                    </button>
                    <button className="flex-shrink-0 w-14 h-20 rounded-xl bg-surface-container-high text-on-surface-variant flex flex-col items-center justify-center hover:bg-surface-container-highest">
                      <span className="text-xs font-medium">Sel</span>
                      <span className="text-xl font-bold">13</span>
                    </button>
                    <button className="flex-shrink-0 w-14 h-20 rounded-xl bg-surface-container-high text-on-surface-variant flex flex-col items-center justify-center hover:bg-surface-container-highest">
                      <span className="text-xs font-medium">Rab</span>
                      <span className="text-xl font-bold">14</span>
                    </button>
                    <button className="flex-shrink-0 w-14 h-20 rounded-xl bg-surface-container-high text-on-surface-variant flex flex-col items-center justify-center hover:bg-surface-container-highest">
                      <span className="text-xs font-medium">Kam</span>
                      <span className="text-xl font-bold">15</span>
                    </button>
                    <button className="flex-shrink-0 w-14 h-20 rounded-xl bg-surface-container-high text-on-surface-variant flex flex-col items-center justify-center hover:bg-surface-container-highest">
                      <span className="text-xs font-medium">Jum</span>
                      <span className="text-xl font-bold">16</span>
                    </button>
                  </div>

                  {/* Time Slots */}
                  <div className="mt-6 space-y-4">
                    <span className="text-label-md text-on-surface-variant font-bold uppercase tracking-[0.05em]">
                      Slot Waktu Tersedia
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="py-3 px-2 rounded-lg border border-primary/20 bg-primary/5 text-primary text-sm font-semibold text-center">
                        09:00 - 10:00
                      </button>
                      <button className="py-3 px-2 rounded-lg border border-outline-variant/30 text-on-surface-variant text-sm font-medium text-center hover:bg-surface-container">
                        10:00 - 11:00
                      </button>
                      <button className="py-3 px-2 rounded-lg border border-outline-variant/30 text-on-surface-variant text-sm font-medium text-center hover:bg-surface-container">
                        11:00 - 12:00
                      </button>
                      <button className="py-3 px-2 rounded-lg bg-surface-dim/40 text-on-surface-variant/40 text-sm font-medium text-center cursor-not-allowed line-through">
                        12:00 - 13:00
                      </button>
                      <button className="py-3 px-2 rounded-lg border border-outline-variant/30 text-on-surface-variant text-sm font-medium text-center hover:bg-surface-container">
                        13:00 - 14:00
                      </button>
                      <button className="py-3 px-2 rounded-lg border border-outline-variant/30 text-on-surface-variant text-sm font-medium text-center hover:bg-surface-container">
                        14:00 - 15:00
                      </button>
                    </div>
                  </div>

                  {/* Price Summary */}
                  <div className="mt-8 pt-6 border-t border-outline-variant/15 flex justify-between items-end">
                    <div>
                      <span className="text-on-surface-variant text-xs">Total Harga (1 Jam)</span>
                      <p className="text-2xl font-bold text-on-surface">Rp 250.000</p>
                    </div>
                    <span className="text-primary text-xs font-bold bg-primary-fixed px-2 py-1 rounded">
                      Promo 10%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar (Booking) */}
      <div className="fixed bottom-0 left-0 w-full bg-[#f8f9fa]/80 backdrop-blur-xl z-[60] px-6 pt-4 pb-8 shadow-[0px_-12px_32px_rgba(25,28,29,0.06)] lg:hidden">
        <div className="flex items-center justify-between gap-4 max-w-screen-xl mx-auto">
          <div>
            <span className="text-xs text-on-surface-variant">Mulai dari</span>
            <p className="text-xl font-extrabold text-on-surface leading-tight">
              Rp 250rb<span className="text-xs font-medium text-on-surface-variant">/jam</span>
            </p>
          </div>
          <button className="flex-1 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold py-4 px-8 rounded-full shadow-lg active:scale-95 transition-transform">
            Pesan Sekarang
          </button>
        </div>
      </div>

      {/* Desktop Sticky Button */}
      <div className="hidden lg:flex fixed bottom-8 right-8 z-[70]">
        <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold py-5 px-10 rounded-full shadow-2xl hover:opacity-90 active:scale-95 transition-all flex items-center gap-3">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            calendar_today
          </span>
          Pesan Sekarang
        </button>
      </div>
    </>
  );
}
