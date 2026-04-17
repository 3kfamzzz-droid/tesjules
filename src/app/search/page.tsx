import BottomNavBar from '@/components/BottomNavBar';

export default function Search() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fa]/80 dark:bg-[#191c1d]/80 backdrop-blur-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)] flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#451ebb] dark:text-[#d0bcff] active:scale-95 transition-transform duration-200 cursor-pointer">menu</span>
          <h1 className="text-2xl font-extrabold tracking-tighter text-[#451ebb] dark:text-[#d0bcff] font-['Manrope']">Reserveo</h1>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-[10px] text-on-primary font-bold active:scale-95 transition-transform duration-200">
          JD
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
        {/* Search & Hero */}
        <section className="mb-10">
          <h2 className="font-headline text-[2.5rem] leading-[1.1] font-extrabold tracking-tight mb-6 text-on-surface">
            Temukan <span className="text-primary">Ruang</span> Inspirasimu
          </h2>
          <div className="relative mb-8">
            <div className="flex items-center bg-surface-container-highest rounded-2xl px-5 py-4 gap-3 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <span className="material-symbols-outlined text-on-surface-variant">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-on-surface-variant/60 font-medium outline-none"
                placeholder="Cari aktivitas atau tempat..."
                type="text"
              />
            </div>
          </div>

          {/* Location Filter Chips */}
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 hide-scrollbar">
            <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg shadow-primary/20">Semua Lokasi</button>
            <button className="bg-surface-container-high text-on-surface-variant px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-surface-container-highest transition-colors">Jakarta</button>
            <button className="bg-surface-container-high text-on-surface-variant px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-surface-container-highest transition-colors">Bandung</button>
            <button className="bg-surface-container-high text-on-surface-variant px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-surface-container-highest transition-colors">Bali</button>
          </div>
        </section>

        {/* Category Grid */}
        <section className="space-y-12">
          {/* Padel Category */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-primary">Olahraga Populer</span>
                <h3 className="font-headline text-xl font-bold">Padel Court</h3>
              </div>
              <button className="text-primary text-sm font-bold flex items-center gap-1">Lihat Semua <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>

            <div className="relative group">
              <div className="w-full aspect-[4/5] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-xl bg-surface-container">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFIQ4SHsre8XxA3g-mbXzGR-HYHnDNMG0DC-3AFcpjPCjaF1MtoY8J5Bb3TB6dzrPlG2R0V_4p-zzc-rXd8Uxn-u5DzuI-Ja_zEGEDN0SGEb96EO5iD88Q4Cb1CCsi1PJoaKLBKDetnjAmutYfUnUCWqEVML1GdwzUAILenJTBk7o6ewzXlJ5U06LmdSew8-ab6aUirjLb3cFOjHzVctK1lOFgRjcDd4VwuqrOOon2tYXafqvkpWSwzxqvw55BHg7orlcvBc-Oww8s"
                />
                <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold text-on-surface">4.9</span>
                </div>
              </div>
              <div className="absolute -bottom-6 left-4 right-4 bg-surface-container-lowest p-5 rounded-2xl shadow-xl shadow-on-surface/5">
                <h4 className="font-headline font-bold text-lg mb-1">Elite Padel Club</h4>
                <div className="flex items-center gap-2 text-on-surface-variant text-xs mb-3">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  Jakarta Selatan
                </div>
                <div className="flex justify-between items-center border-t border-surface-container pt-3">
                  <div>
                    <span className="text-xs text-on-surface-variant block">Mulai dari</span>
                    <span className="text-primary font-bold">Rp 250.000<span className="text-[10px] font-normal text-on-surface-variant">/jam</span></span>
                  </div>
                  <button className="bg-primary text-on-primary px-4 py-2 rounded-full text-xs font-bold active:scale-95 transition-transform">Pesan</button>
                </div>
              </div>
            </div>
          </div>

          {/* Studio Musik Category */}
          <div className="space-y-4 pt-4">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-primary">Kreativitas</span>
                <h3 className="font-headline text-xl font-bold">Studio Musik</h3>
              </div>
              <button className="text-primary text-sm font-bold flex items-center gap-1">Lihat Semua <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>

            <div className="relative group">
              <div className="w-full aspect-[4/5] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-xl bg-surface-container">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfn6cxetBIHd0Wsj32UfmH_y1TaaGPQeZHaWNR1q1YNs8FhTRmSGK2Mi7PME0fiEOxnO0xvSznEmDkYDvdwlWAxJQ8Pg4P3BAzIfbHAp2ybd4vgdEI5rpBt6eF0-zYR41racAQU-nwONMfW_fsLcJFh_dq1PLbztzlKpxcRY5KFEBbGnQlvq9vKq2GvDD3SgiF_KubEc7oUP23sAvKk9ip_zrNHKJ_TMXOhzYHpMeHIK8qoE0XXGnBC18b3GcUiwnprRTsAmdl0xO6"
                />
                <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold text-on-surface">4.8</span>
                </div>
              </div>
              <div className="absolute -bottom-6 left-4 right-4 bg-surface-container-lowest p-5 rounded-2xl shadow-xl shadow-on-surface/5">
                <h4 className="font-headline font-bold text-lg mb-1">Rhythm Beats Studio</h4>
                <div className="flex items-center gap-2 text-on-surface-variant text-xs mb-3">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  Bandung
                </div>
                <div className="flex justify-between items-center border-t border-surface-container pt-3">
                  <div>
                    <span className="text-xs text-on-surface-variant block">Sesi Latihan</span>
                    <span className="text-primary font-bold">Rp 120.000<span className="text-[10px] font-normal text-on-surface-variant">/sesi</span></span>
                  </div>
                  <button className="bg-primary text-on-primary px-4 py-2 rounded-full text-xs font-bold active:scale-95 transition-transform">Cek Jadwal</button>
                </div>
              </div>
            </div>
          </div>

          {/* Wedding Venue Category */}
          <div className="space-y-4 pt-4">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-primary">Momen Spesial</span>
                <h3 className="font-headline text-xl font-bold">Wedding Venue</h3>
              </div>
              <button className="text-primary text-sm font-bold flex items-center gap-1">Lihat Semua <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>

            <div className="relative group">
              <div className="w-full aspect-[4/5] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-xl bg-surface-container">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoaXwa1LbDQtqV7y-W35TbJDbAVEWFmgWMHizRDKIhqYQPI0_gILwMVhemP22h_A-4I_IAAuMT1AD9RhFHlHQt6CzGJZIvpoqHTRumubI_NQ3pTlPUr_A2QdPpvSkAtg7d8OC-07Dzy5qmRF5yALgcIWqt0Z-hg1qMVoQN9WZqEw6eC8rGQG0pnxHvL8KfgfK8s148OSRZYXLqFCsLc8YDbeFrry2SLk4YHPKSCqCGlislPlcFvHKFjnO3Hli9w45eaMGTBp6llZdC"
                />
                <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold text-on-surface">5.0</span>
                </div>
                <div className="absolute top-4 right-4 bg-tertiary-container px-3 py-1 rounded-full">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Eksklusif</span>
                </div>
              </div>
              <div className="absolute -bottom-6 left-4 right-4 bg-surface-container-lowest p-5 rounded-2xl shadow-xl shadow-on-surface/5">
                <h4 className="font-headline font-bold text-lg mb-1">Ocean Serenity Chapel</h4>
                <div className="flex items-center gap-2 text-on-surface-variant text-xs mb-3">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  Uluwatu, Bali
                </div>
                <div className="flex justify-between items-center border-t border-surface-container pt-3">
                  <div>
                    <span className="text-xs text-on-surface-variant block">Full Day Package</span>
                    <span className="text-primary font-bold">Rp 45.000.000</span>
                  </div>
                  <button className="bg-primary text-on-primary px-4 py-2 rounded-full text-xs font-bold active:scale-95 transition-transform">Konsultasi</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNavBar />
    </>
  );
}
