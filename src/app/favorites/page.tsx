export default function Favorites() {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-[0px_12px_32px_rgba(25,28,29,0.06)] tonal-shift bg-slate-50 dark:bg-slate-800/50">
        <div className="flex items-center justify-between px-6 h-16 w-full">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-violet-700 dark:text-violet-400 active:scale-95 transition-transform" data-icon="arrow_back">arrow_back</span>
            <h1 className="font-manrope font-bold text-lg tracking-tight text-violet-700 dark:text-violet-400">Favorit</h1>
          </div>
          <div className="font-manrope font-black text-violet-700 dark:text-violet-400 tracking-tighter text-xl">Reserveo</div>
        </div>
      </header>

      <main className="pt-24 px-6 pb-32">
        {/* Editorial Header */}
        <div className="mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant mb-2">Koleksi Anda</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface leading-tight">Tempat yang <br/>Anda Cintai.</h2>
        </div>

        {/* Filter Chips (Subtle Glassmorphism) */}
        <div className="flex gap-3 overflow-x-auto pb-6 hide-scrollbar">
          <button className="bg-on-secondary-fixed text-on-secondary-fixed-variant px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap">Semua</button>
          <button className="bg-surface-container-high text-on-surface-variant px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap">Olahraga</button>
          <button className="bg-surface-container-high text-on-surface-variant px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap">Restoran</button>
          <button className="bg-surface-container-high text-on-surface-variant px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap">Wellness</button>
        </div>

        {/* Favorites Bento/Asymmetric Grid */}
        <div className="grid grid-cols-1 gap-8">
          {/* Featured Favorite Card (Large) */}
          <div className="relative group">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-container-low shadow-sm">
              <img
                alt="The Glass House"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdDNLLFHn9dE42kn6nTSKdGTRx98bQODAlyP8RLMDRYJhV-X-Fxua0tq2Pq5fyq5Fbk3ykNBvdM70jS79LYW8KHKuf8IEfNTNCnncKbELZNTYGMAr9U8XZ1t6TSy_f3Tiht9OAxMMtQRHbKIJhuQMhfIRekw615251J3Bqa83-vHQiY6ZYIvuxqbPx71DF1sSUy20KPVD93HkNNDTlCeImaxtIk012ZNRv_qNWtssJM-M5vpGWpNJwefYANLbQzoIu0Rve152yPPNH"
              />
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-lg active:scale-90 transition-all">
                  <span className="material-symbols-outlined text-primary filled-icon" data-icon="favorite" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 left-4 right-4 bg-surface-container-lowest p-6 rounded-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-on-surface">The Glass House</h3>
                  <p className="text-sm text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]" data-icon="location_on">location_on</span> Senopati, Jakarta
                  </p>
                </div>
                <div className="bg-tertiary-fixed px-2 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[14px] filled-icon" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold text-on-tertiary-fixed">4.9</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="text-primary font-extrabold text-lg">Rp 450.000<span className="text-xs font-medium text-on-surface-variant">/jam</span></span>
                <button className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">Pesan</button>
              </div>
            </div>
          </div>

          <div className="h-8"></div>{/* Spacing for overlapping card */}

          {/* Grid for smaller favorites */}
          <div className="grid grid-cols-2 gap-4">
            {/* Item 2 */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low">
                <img
                  alt="Elite Padel Club"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5-yMjNQ-9MNWsXtBPzmjAKb-XOjqp1GIQlp_aisoBLd4wCyBaky6xSlLx7Z56lrTRjMi37f46PxlJOOKU2CF_0TsgGJ42-nuUJ4B48DSEQsoJn4-68alJ1hxqQzyHG2i5_GdgNWJSJNBxhM54w2DWp9i_yFA9_YgYG65EmkCvSsoJ_MoEpmToJ3cXVYhkxZ_D3QXVo0DCJlDCDsRTVoRpvE-zZdFMavvk7H0QCrN_D_GYOvhxviwIi3-JW0s3W7ODmC_kR4ESiVJa"
                />
                <div className="absolute top-2 right-2">
                  <div className="bg-white/80 backdrop-blur-sm p-1.5 rounded-full">
                    <span className="material-symbols-outlined text-primary text-[18px] filled-icon" data-icon="favorite" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-on-surface text-sm truncate">Elite Padel Club</h4>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] font-bold text-on-surface">4.8</span>
                  <span className="text-[10px] text-on-surface-variant">• Kuningan</span>
                </div>
                <p className="text-xs font-bold text-primary mt-1">Rp 200rb</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low">
                <img
                  alt="The Rooftop Pool"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuADrkFfl1XQFP2qYzEby0Qi9OOwsDMiuWodQd4w6c0KcmKHe4FgSI9ACir7SbMXoUSPxtAAYWHQGhvTZ8PVpA_JPUm3KfbmLGfdJmePi7kPdFGV1dKKeCUH8CKr4G0rU7qh7YzhKOrWQ3VMuT-M_9m225XMkvWvLTKvNE847GjoJtyid32nnUFdL2r03bI1U937r1Ti7cRisj6gqUBVbUsCDc3Yn5Vb9RR2V4RsC8q1Spt--5q8xNqQwM2Ife9LUrwe1CCtHXWDQe5i"
                />
                <div className="absolute top-2 right-2">
                  <div className="bg-white/80 backdrop-blur-sm p-1.5 rounded-full">
                    <span className="material-symbols-outlined text-primary text-[18px] filled-icon" data-icon="favorite" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-on-surface text-sm truncate">The Rooftop Pool</h4>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] font-bold text-on-surface">4.7</span>
                  <span className="text-[10px] text-on-surface-variant">• Sudirman</span>
                </div>
                <p className="text-xs font-bold text-primary mt-1">Rp 750rb</p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low">
                <img
                  alt="Zen Garden Spa"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoyL96aDETiIY-PLeHYJkEeup_xU9g9lUFfEC5T4VwmrMAhGNkmsdp57xKPjK1pnLUuhl8ZM60TJqbyXeX3K1f_aOs7_5fYK5b_2MppjyRpTh85ik-ULLQu6B3jHQc62PcE9h3zehfflL0_hiHjWU2MxXA8pZf2wO62rJyW3SPkVGF23QwkHztBbOtpKSI8J2tFzfAgqW250zz-TE4gyE8gG4nVs4Y9BxdVHWsFW-t_FrNKBaik3fqNclEQLtBawko_IeReHYUQ5lZ"
                />
                <div className="absolute top-2 right-2">
                  <div className="bg-white/80 backdrop-blur-sm p-1.5 rounded-full">
                    <span className="material-symbols-outlined text-primary text-[18px] filled-icon" data-icon="favorite" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-on-surface text-sm truncate">Zen Garden Spa</h4>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] font-bold text-on-surface">4.9</span>
                  <span className="text-[10px] text-on-surface-variant">• Kemang</span>
                </div>
                <p className="text-xs font-bold text-primary mt-1">Rp 320rb</p>
              </div>
            </div>

            {/* Item 5 */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low">
                <img
                  alt="Industrial Loft"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtgvy2no3s7c9S878Yqpz6CWzzXeBum2rHmR-c5XkcWwUvxqHzqNCyflwea3e-cSvB5lEATTI24GOCwQcArjLZ3KK39xkH3B5_yGnqJDECutVMy9JfhrIhg2Ci54ef2tAaCGQ008pQz6HWNhFOkG_lvyVkQGBPQ95T-C6pnDk-UJAv44_YKQMGv-lXlQ5XDxhOWne91b5z2dJAOPYnyh7S2b7vsVlN-eJVptWxo342m077a9oXHsOgIqnmlKXwB4g7wu35pSv7HUhy"
                />
                <div className="absolute top-2 right-2">
                  <div className="bg-white/80 backdrop-blur-sm p-1.5 rounded-full">
                    <span className="material-symbols-outlined text-primary text-[18px] filled-icon" data-icon="favorite" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-on-surface text-sm truncate">Industrial Loft</h4>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] font-bold text-on-surface">4.6</span>
                  <span className="text-[10px] text-on-surface-variant">• Menteng</span>
                </div>
                <p className="text-xs font-bold text-primary mt-1">Rp 1.2jt</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 z-50 rounded-t-[1.5rem] shadow-[0px_-12px_32px_rgba(25,28,29,0.06)] tonal-shift">
        <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-4 py-1.5 hover:text-violet-600 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="explore">explore</span>
          <span className="font-inter text-[10px] font-semibold uppercase tracking-wider">Eksplor</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-4 py-1.5 hover:text-violet-600 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="confirmation_number">confirmation_number</span>
          <span className="font-inter text-[10px] font-semibold uppercase tracking-wider">Pesanan</span>
        </a>
        <a className="flex flex-col items-center justify-center text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-900/30 rounded-2xl px-4 py-1.5 active:scale-90 transition-all duration-200" href="#">
          <span className="material-symbols-outlined mb-1 filled-icon" data-icon="favorite" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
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
