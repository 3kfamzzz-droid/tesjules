import TopAppBar from '@/components/TopAppBar';
import BottomNavBar from '@/components/BottomNavBar';

export default function Home() {
  return (
    <>
      <TopAppBar />
      <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12">
          <h2 className="font-headline font-extrabold text-4xl md:text-5xl lg:text-6xl text-on-surface mb-8 tracking-tight leading-tight max-w-2xl">
            Mau cari tempat apa hari ini?
          </h2>
          {/* Search Bar */}
          <div className="relative group max-w-3xl">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-outline">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="w-full bg-surface-container-highest border-none rounded-xl py-5 pl-14 pr-6 text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all duration-300 placeholder:text-on-surface-variant/60"
              placeholder="Cari lapangan, co-working, atau studio..."
              type="text"
            />
            <button className="absolute right-3 inset-y-3 px-6 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full font-semibold text-sm hover:opacity-90 active:scale-95 transition-all">
              Cari
            </button>
          </div>
        </section>

        {/* Categories Bento Layout */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline font-bold text-xl uppercase tracking-widest text-on-surface-variant/70 text-[0.75rem]">
              Kategori Pilihan
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <button className="group flex flex-col items-center justify-center p-6 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 shadow-sm hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">sports_tennis</span>
              </div>
              <span className="font-bold text-sm">Olahraga</span>
            </button>
            <button className="group flex flex-col items-center justify-center p-6 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 shadow-sm hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">laptop_mac</span>
              </div>
              <span className="font-bold text-sm">Kerja</span>
            </button>
            <button className="group flex flex-col items-center justify-center p-6 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 shadow-sm hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">theater_comedy</span>
              </div>
              <span className="font-bold text-sm">Hiburan</span>
            </button>
            <button className="group flex flex-col items-center justify-center p-6 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 shadow-sm hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">spa</span>
              </div>
              <span className="font-bold text-sm">Gaya Hidup</span>
            </button>
            <button className="group flex flex-col items-center justify-center p-6 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 shadow-sm hover:shadow-md col-span-2 md:col-span-1">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">celebration</span>
              </div>
              <span className="font-bold text-sm">Acara</span>
            </button>
          </div>
        </section>

        {/* Featured Section (Asymmetric Grid) */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest mb-2 block">
                Paling Populer
              </span>
              <h3 className="font-headline font-bold text-3xl">Rekomendasi Teratas</h3>
            </div>
            <a className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all" href="#">
              Lihat Semua <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Large Card */}
            <div className="md:col-span-7 group relative">
              <div className="aspect-[4/5] md:aspect-video rounded-xl overflow-hidden shadow-2xl relative">
                <img
                  alt="Co-working space modern"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUHfy91R_ZfuxVFpTb3TgHgujt7cmHgUXvqoj2m5zvaL5Y7VmsWJJmie82YhylekC23fbefC2lBRjs2Rl51sas0RI8YF-3asBZ0Sp-TpTP4XzMED_5lxcxOOye3aW9MICMBn8B09PjUco5ESNqHAlhvq_udN4cbg4Pdwl7nXVknNLTzVQM1W3x5mlP2yZ021s2i3k6NiI0hCHvNVgVHdyvPXhly6tWT4kH36WXeaBu74d4SxV6Ssf2yN7DfepLOOWCxazZdK0hgeis"
                />
                <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>{' '}
                  Terlaris
                </div>
              </div>
              <div className="absolute -bottom-6 left-6 right-6 p-8 bg-surface-container-lowest rounded-xl shadow-xl transform group-hover:-translate-y-2 transition-transform duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline font-bold text-2xl">The Hive Workspace</h4>
                  <div className="text-right">
                    <span className="text-xs text-on-surface-variant block">Mulai dari</span>
                    <span className="text-primary font-bold text-lg">
                      Rp 150.000<span className="text-xs font-normal text-on-surface-variant">/hari</span>
                    </span>
                  </div>
                </div>
                <p className="text-on-surface-variant text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">location_on</span> Jakarta Selatan, SCBD
                </p>
              </div>
            </div>

            {/* Vertical Cards Column */}
            <div className="md:col-span-5 flex flex-col gap-8 md:pt-12">
              <div className="group flex gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-all">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    alt="Lapangan Futsal Indoor"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcgvWGsKdfQKRY2oZ4rm6GIreU1oXGsOGULTgHL8waFe2_VJDn7WK4R8hsYjM5HaBI9EJNVs3rmsNGwjikvJFhdAS1yAPU6Xwkefgj5Kgaeus5YNEu31xY92zewbQTlUm2VBbamx6viYlHzMrWgZhdmD60HKSN4zxXuQHs8AP31Jkdd9EQNcXzTA_3WF7LkPMIOQqljMDJqlbFoGfRV5Vq6dQU8iJA34l7aizrSDt_j4NEV6nl3XWOHE-gWpiq1C9UOZuZ76wrMi2p"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h5 className="font-bold text-lg mb-1">Elite Arena Futsal</h5>
                  <p className="text-xs text-on-surface-variant mb-2">Pancoran, Jakarta</p>
                  <span className="text-primary font-bold">
                    Rp 250.000 <span className="font-normal text-xs text-on-surface-variant">/jam</span>
                  </span>
                </div>
              </div>
              <div className="group flex gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-all">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    alt="Studio Musik High-end"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIu0E3wU39sGkJLs98DCTLBl_f03yspy48o9jeLGssmYmcs7dsJk2eslntKDzhpOJ6zB-K4we6j0y5nXPkAeoUYdxcUzicfBZP78PMhuwnZOX_WPI-bZfHqBOD1YyYXGB-D5wU4i45D6lJCXoqq5VkhhUscIGsR7I8EVs1OiE1fTc-dqCACVCPui62uv-WHVWwOnG7uJSi50feWTKLvAOz_L0ZeqpfIZ0haTYVYvIYXojQU_LJCBKxL5OD_tRccCPU3lclVT53iWAf"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h5 className="font-bold text-lg mb-1">Sonic Lab Studio</h5>
                  <p className="text-xs text-on-surface-variant mb-2">Tangerang Selatan</p>
                  <span className="text-primary font-bold">
                    Rp 180.000 <span className="font-normal text-xs text-on-surface-variant">/jam</span>
                  </span>
                </div>
              </div>
              <div className="group flex gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-all">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    alt="Yoga Studio Calm"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi1pb3xmxv0xqOVLsZKuDZXxOdclSWH0mqT-t3Ol0cwJnS-XGjYqRxSFPsuJOzKvra0UR2Xpz4ncxt_hHfwYHYFuHvDTCTam5XCvJm__h6A_Zxs7dzUs0n5j-qZo_cWXkiJ6UlV1B9E4flKU8yMyJGqRw3Wy8meRQU5C9lUSNTWOvkIrQ5WGoKUbPrFTo7rsLuZ95BUC5RTEEkJV21e4YBsKq7Yny-bAf1aS4CZQcTv3QfRa0aO3CY7Sbxy3n35GmcQNytVXGBOVdl"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h5 className="font-bold text-lg mb-1">Zen Garden Yoga</h5>
                  <p className="text-xs text-on-surface-variant mb-2">Ubud, Bali</p>
                  <span className="text-primary font-bold">
                    Rp 120.000 <span className="font-normal text-xs text-on-surface-variant">/sesi</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Promotion Banner */}
        <section className="mb-16">
          <div className="relative w-full rounded-[2rem] overflow-hidden p-10 md:p-16 min-h-[300px] flex items-center">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1c0062] to-primary"></div>
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 mix-blend-overlay">
              <img
                alt="Interior Restoran Elegan"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLj3bCsjEJbqYAlZYVxNIAEggEWLxA52zizLYfNUyk5AoOPV9aN8qhpbvmEy7TyXfG_TNej56H3Px4m9IFBcoPAsO0tMfVV6bViDXfc9SjusUh1w4pOq61EodKGMRdKD8OyWonLK-SLgeidMNai0N0yALaJ6cbALFSOss64cGBsBSjREUK_SL_H2KewVS2vQcVJ-mqrOzbvths4XRGn0WSJFA0KX7NC6OHnMCU5GFUuUahsgn9uPS98YUDgvjdeaU-PI94wR7rxhFl"
              />
            </div>
            <div className="relative z-10 max-w-xl">
              <h3 className="text-on-primary font-headline font-extrabold text-4xl mb-4 leading-tight">
                Rayakan Momen Spesialmu di Tempat Terbaik.
              </h3>
              <p className="text-on-primary/80 mb-8 text-lg">
                Dapatkan diskon hingga 30% untuk reservasi tempat acara minggu ini.
              </p>
              <button className="bg-surface-container-lowest text-primary px-8 py-4 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-lg">
                Cek Promo Sekarang
              </button>
            </div>
          </div>
        </section>

        {/* Near You Section (Horizontal Scroll) */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-headline font-bold text-2xl">Terdekat di Sekitarmu</h3>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 -mx-6 px-6">
            {/* Card 1 */}
            <div className="min-w-[280px] md:min-w-[320px] bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="h-48 relative">
                <img
                  alt="Kafe Estetik"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj6cBG6BMrszGaI81Tw-xGAXwTsp4b6vcWlQhFq4c1oqfDrt2Ovm2murvYlcRxVpTVeC2pH31-YvGEXw5rllYVRepW08tLPUJbY4-9PgwnkYdMQ8pWhYXxWvz2bwMt2KKbP4fe0IgMD_k-Hd4d8CFl7IdCHAjwzkIjRtBYp5YT3X9l9WpJf0tsLRbYrYFcS91bScelgAToyNO24mLXeSFJMrGSLPmrfe-AWPPSO2wJs8vThNUTV4S9rXRON02bFLYVd9OvRm8YgLHD"
                />
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">favorite</span>
                </button>
              </div>
              <div className="p-5">
                <span className="text-[0.65rem] font-bold uppercase tracking-widest text-primary mb-1 block">
                  Kafe &amp; Bistro
                </span>
                <h6 className="font-bold text-lg mb-1">Blue Moon Cafe</h6>
                <p className="text-xs text-on-surface-variant flex items-center gap-1 mb-4">
                  <span className="material-symbols-outlined text-xs">location_on</span> 1.2 km • Kemang
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-tertiary">
                    <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="text-xs font-bold">4.8</span>
                  </div>
                  <span className="font-bold text-on-surface">Rp 50rb - 150rb</span>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="min-w-[280px] md:min-w-[320px] bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="h-48 relative">
                <img
                  alt="Wellness Center"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoTzlmNsMWZvk2CUkRrlO6MjDsNMiQC8s4xP4hCJC8zY6Ucv4yeiB5LOYcdK8fblfjKzYcEpkcH8xIui9T19Ncq23AdOs6Y5K9bNkVKUfQUWe3P8AGqoVO3y_FkW8SqmJ9mrVZVBXA2ImkE6m4gP7i-9c7awmwj59kkPxL5_Qv4TYLszjPatFbq9sYNv0m9IOfxWYtkX6yBDyWaskB3_hAAP7XzbXh6-vvaz5OKbLn2-H0xLdoFdMXHFIEhmnBQtb5tIy1SF9sijtB"
                />
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">favorite</span>
                </button>
              </div>
              <div className="p-5">
                <span className="text-[0.65rem] font-bold uppercase tracking-widest text-primary mb-1 block">
                  Wellness
                </span>
                <h6 className="font-bold text-lg mb-1">Aura Spa &amp; Wellness</h6>
                <p className="text-xs text-on-surface-variant flex items-center gap-1 mb-4">
                  <span className="material-symbols-outlined text-xs">location_on</span> 2.5 km • Senopati
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-tertiary">
                    <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="text-xs font-bold">4.9</span>
                  </div>
                  <span className="font-bold text-on-surface">Rp 300rb - 800rb</span>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="min-w-[280px] md:min-w-[320px] bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="h-48 relative">
                <img
                  alt="Gaming Studio"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpCYlllsZ-r2lpprSg5uW0x3qSdnQj8oh6aI8leYDbghK-JbB7gdO8kp0Xwx9dL8Ijces92Lf50Vav9PEgry60ZO68yNuL3eaXOoSotUScrM6op4Q4ROsx9Kk2tZRcQz4TA602W16Gdy65A2SXH8z0XbqGBd0e_5z0U6gF8Z5EkrFQJbNbxMekhXOfo3BfF8CCMn_rN9zn76FCW-ViZQD8cyH0Nz9A1MgCeI2_WTs3wNhlGdxhBUFsxhZuX1Z6K-7KDC0FVmwH0qg-"
                />
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">favorite</span>
                </button>
              </div>
              <div className="p-5">
                <span className="text-[0.65rem] font-bold uppercase tracking-widest text-primary mb-1 block">
                  Hiburan
                </span>
                <h6 className="font-bold text-lg mb-1">Nexus Gaming Lounge</h6>
                <p className="text-xs text-on-surface-variant flex items-center gap-1 mb-4">
                  <span className="material-symbols-outlined text-xs">location_on</span> 0.8 km • Blok M
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-tertiary">
                    <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="text-xs font-bold">4.7</span>
                  </div>
                  <span className="font-bold text-on-surface">Rp 35rb - 75rb</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-all z-40 md:hidden">
        <span className="material-symbols-outlined">map</span>
      </button>

      <BottomNavBar />
    </>
  );
}
