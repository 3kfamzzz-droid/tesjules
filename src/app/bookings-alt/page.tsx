export default function BookingsAlt() {
  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
        <div className="flex items-center justify-between px-6 h-16 w-full">
          <div className="flex items-center gap-4">
            <button className="active:scale-95 transition-transform text-violet-700 dark:text-violet-400">
              <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
            </button>
            <h1 className="font-manrope font-bold text-lg tracking-tight text-on-surface">Pesanan Saya</h1>
          </div>
          <div className="font-manrope font-black text-violet-700 dark:text-violet-400 tracking-tighter">Reserveo</div>
        </div>
      </nav>

      <main className="pt-20 pb-32 px-6">
        {/* Tab Switcher */}
        <div className="flex p-1.5 bg-surface-container-high rounded-full mb-8">
          <button className="flex-1 py-2.5 px-4 rounded-full text-sm font-semibold bg-white text-primary shadow-sm transition-all">
            Mendatang
          </button>
          <button className="flex-1 py-2.5 px-4 rounded-full text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-all">
            Riwayat
          </button>
        </div>

        {/* Featured/Upcoming Booking - Editorial Layout */}
        <section className="mb-10">
          <h2 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-4">Paling Dekat</h2>
          <div className="relative group">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-surface-container">
              <img
                alt="Rhythm Beats Studio"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO-YZfuQxJTBJcxBViMV9wThOzvMoRP2_Xrtuvf0vBYACK6lOMfMsaYRNQOrnIwan7gcluhyjoKRAXML4sM0qTFriWVx2kl5hNEX7v-8R6UCxQMZx0po3N3Y39-FAkkeDr89LZHVsXRLDe3P4HVDNeroXuI_K2076lR706iUtDQ9YZBigjwDA7r4c17iA9rZLX3mFr1e2QDrdPehiiBNNplWfz0-Ikjg4HkvoyRpIRWxIpFx3O96swAc7LFHkmwoMAdkw8EE45hcxX"
              />
            </div>
            <div className="absolute -bottom-4 left-6 right-6 p-6 bg-surface-container-lowest rounded-2xl shadow-[0px_12px_32px_rgba(25,28,29,0.08)]">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="inline-block px-3 py-1 bg-violet-50 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full mb-2">
                    Terkonfirmasi
                  </span>
                  <h3 className="font-manrope text-xl font-bold leading-tight">Rhythm Beats Studio</h3>
                </div>
                <div className="h-12 w-12 bg-primary-fixed rounded-2xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="music_note">music_note</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-on-surface-variant text-sm">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span>
                  <span className="font-medium">15 Okt 2023</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm" data-icon="schedule">schedule</span>
                  <span className="font-medium">14:00 - 16:00</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Bookings - Asymmetric List */}
        <section className="space-y-12 pt-8">
          <h2 className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">Minggu Depan</h2>

          {/* Card 2 */}
          <div className="flex gap-6 items-center">
            <div className="w-24 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-surface-container">
              <img
                alt="Power Fit Gym"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZRRGRgKdQhcbUHi0s74b_j6hApXw1_eFF26q3KQMdxzINjHXXibzKBifqoiRuDYmqX2jV5FrhPjJLr_cK0AAZ8YVyBsHmn4dzQQgutkHgfeFig7tQ4rJe5RYGczjtm17EOSvSj1-N30hpUj2LWls_pZXS_8tOOFWq2yuE8qSOFS4sVheWNeRUtQTQGYfOdtIM3zzaIQ1iYGiJunqJU8hV9__g59CSUzu_H3vnjA6VuiTjFqNdfsUncnLuQICQT16hVNuQubmPitL6"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Terkonfirmasi</span>
              </div>
              <h3 className="font-manrope text-lg font-bold mb-1">Power Fit Gym</h3>
              <p className="text-sm text-on-surface-variant font-medium mb-3">22 Okt 2023 • 08:00</p>
              <button className="text-primary text-xs font-bold flex items-center gap-1">
                LIHAT DETAIL
                <span className="material-symbols-outlined text-xs" data-icon="chevron_right">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-row-reverse gap-6 items-center">
            <div className="w-24 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-surface-container">
              <img
                alt="The Hive Coworking"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa9E2znmPLzZbKhfwsBzKL9ywKvRQ34QP2Vl2VHlOf72ANSg5CU4lNrmXZxWOjjYwt9hbOiwwBLQosk4y6SXEACsTFNF1qSDYL0htg7vdhXf4mkFSE4rF7o1i15Mr_WYex4tR0v_TZgk9ijb6QVpYLMSMKivv8goWL6sBigBbRoNv9DQJ2407rmccqRwGMUgT28xl_9tlWowBL5ALsdfsBj4mdF9AWcLcvSL0G2-U8AhJj95Ry3cPAIwqqCzzemb-32O30sTRuXQGl"
              />
            </div>
            <div className="flex-1 text-right">
              <div className="flex items-center justify-end gap-2 mb-1.5">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Menunggu</span>
                <span className="w-2 h-2 rounded-full bg-outline-variant"></span>
              </div>
              <h3 className="font-manrope text-lg font-bold mb-1">The Hive Coworking</h3>
              <p className="text-sm text-on-surface-variant font-medium mb-3">25 Okt 2023 • 09:00</p>
              <button className="text-primary text-xs font-bold flex items-center gap-1 ml-auto">
                BATALKAN
                <span className="material-symbols-outlined text-xs" data-icon="close">close</span>
              </button>
            </div>
          </div>
        </section>

        {/* Empty State Filler / Recommendation */}
        <section className="mt-20 p-8 rounded-3xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100/50">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary mb-4 shadow-sm">
              <span className="material-symbols-outlined text-3xl" data-icon="explore">explore</span>
            </div>
            <h4 className="font-manrope font-bold text-on-surface mb-2">Ingin cari tempat lain?</h4>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Temukan ribuan studio dan ruang kreatif yang siap mendukung karyamu.</p>
            <button className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-full font-semibold text-sm shadow-lg shadow-primary/20 active:scale-95 transition-all">
              Eksplor Sekarang
            </button>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl z-50 rounded-t-[1.5rem] shadow-[0px_-12px_32px_rgba(25,28,29,0.06)]">
        <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-4 py-1.5 hover:text-violet-600 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="explore">explore</span>
          <span className="font-inter text-[10px] font-semibold uppercase tracking-wider">Eksplor</span>
        </a>
        <a className="flex flex-col items-center justify-center text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-900/30 rounded-2xl px-4 py-1.5 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="confirmation_number" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
          <span className="font-inter text-[10px] font-semibold uppercase tracking-wider">Pesanan</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-4 py-1.5 hover:text-violet-600 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="favorite">favorite</span>
          <span className="font-inter text-[10px] font-semibold uppercase tracking-wider">Favorit</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-4 py-1.5 hover:text-violet-600 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="person">person</span>
          <span className="font-inter text-[10px] font-semibold uppercase tracking-wider">Akun</span>
        </a>
      </nav>
    </>
  );
}
