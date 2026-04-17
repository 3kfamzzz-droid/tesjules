import BottomNavBar from '@/components/BottomNavBar';

export default function Explore() {
  return (
    <>
      {/* TopAppBar - Custom implementation for Explore page to match design */}
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fa] dark:bg-gray-900 bg-opacity-80 backdrop-blur-xl shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">menu</span>
            <span className="text-2xl font-extrabold text-[#451ebb] dark:text-[#5d3fd3] tracking-tight font-headline">Reserveo</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full text-label-md font-medium text-on-surface-variant border border-outline-variant/10">
              <span className="material-symbols-outlined text-[18px]">map</span>
              <span className="font-label uppercase tracking-wider text-[10px]">Lihat Peta</span>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-fixed flex items-center justify-center">
              <img
                alt="Foto Profil Pengguna"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb2z6THfvVamceEbLkgqyZk04fhf7XGGRozvhalc1S5sN4laLiwvIqB8ihQ8VZnPVCX2aJGD_CFC5MMrOM8-f0IWKa1v86SIKibjC-hHjSqMrQlmoOmBwMEbRcqNSPdXSeDxBL8AsYn98Ky6aF0aM_9nKWH48nzjPdFmnkar4vvEqnDEe3kH6LDlOoQnS71Y1zEb63rumHSYCHhx0SAKKCYKM9bAsraZYDcG1dPvGNTXYiKk9sGST5CSMf-S772OEJ_6DLjlAZOa_u"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-28 px-6 max-w-screen-xl mx-auto">
        {/* Editorial Header & Search */}
        <section className="mb-10">
          <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight text-on-surface mb-8 max-w-2xl">
            Temukan ruang yang <span className="text-primary italic">menginspirasi</span> Anda.
          </h1>
          <div className="relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-on-surface-variant">search</span>
            </div>
            <input
              className="w-full bg-surface-container-lowest border-none rounded-xl py-5 pl-14 pr-6 text-lg shadow-[0px_4px_20px_rgba(0,0,0,0.03)] focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/50"
              placeholder="Cari pengalaman Anda berikutnya..."
              type="text"
            />
            <button className="absolute right-3 inset-y-3 px-6 bg-primary text-on-primary rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity active:scale-95">
              Cari
            </button>
          </div>
        </section>

        {/* Filters Grid */}
        <section className="mb-12 overflow-x-auto hide-scrollbar -mx-6 px-6">
          <div className="flex gap-3 pb-4">
            <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-on-secondary-fixed text-on-secondary-fixed-variant whitespace-nowrap">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <span className="font-label text-[11px] font-bold uppercase tracking-widest">Lokasi</span>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high text-on-surface-variant whitespace-nowrap">
              <span className="material-symbols-outlined text-[20px]">payments</span>
              <span className="font-label text-[11px] font-bold uppercase tracking-widest">Harga</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high text-on-surface-variant whitespace-nowrap">
              <span className="material-symbols-outlined text-[20px]">groups</span>
              <span className="font-label text-[11px] font-bold uppercase tracking-widest">Kapasitas</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high text-on-surface-variant whitespace-nowrap">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
              <span className="font-label text-[11px] font-bold uppercase tracking-widest">Waktu</span>
            </button>
            <div className="w-px h-10 bg-outline-variant/20 mx-2"></div>
            <button className="flex items-center gap-2 px-5 py-3 rounded-full border border-outline-variant/30 text-on-surface-variant whitespace-nowrap">
              <span className="material-symbols-outlined text-[20px]">tune</span>
              <span className="font-label text-[11px] font-bold uppercase tracking-widest">Semua Filter</span>
            </button>
          </div>
        </section>

        {/* Content Canvas: Bento/Asymmetric Grid */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Large Hero Card */}
          <div className="md:col-span-8 group cursor-pointer">
            <div className="relative rounded-xl overflow-hidden aspect-[16/9] mb-4">
              <img
                alt="Fine Dining Venue"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPQmpiPHtgG3J523BzG_PncxqElDrAgs87zNgrtkheLkAL77PkAAd93zNpoln7233J-qicWAiSBW-z17i0aSXm95Kh4U8sa9d3AmQXfaLBzuSOJdoivJslXfH1DZGwvbq-ULzbs0PwnPVcfJ09ZeSeqeyceXo9p5wsAquU-34L3VGmu00oZu-v7l9gfNiDv3-ADuRn4ABwoiosacdH-2xoXRHYBmAQsuzRPLYsEzrQ-ZYA80b0Eql3sO6uqTgwGuUR_VpKKMC-wleY"
              />
              <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Populer
              </div>
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
            <div className="flex justify-between items-start -mt-12 relative z-10 mx-6 bg-surface-container-lowest p-6 rounded-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
              <div>
                <h3 className="font-headline font-bold text-2xl text-on-surface">The Glass House</h3>
                <p className="text-on-surface-variant flex items-center gap-1 mt-1 text-sm">
                  <span className="material-symbols-outlined text-[18px]">location_on</span> SCBD, Jakarta Selatan
                </p>
                <div className="flex gap-4 mt-4 text-xs font-medium text-secondary">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">groups</span> 50-100 Orang
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">wifi</span> WiFi Kencang
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end text-primary mb-1">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="font-bold ml-1">4.9</span>
                  <span className="text-on-surface-variant font-normal ml-1">(120+)</span>
                </div>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Mulai Dari</p>
                <p className="text-xl font-headline font-extrabold text-on-surface">
                  Rp 2.500.000<span className="text-sm font-normal text-on-surface-variant">/jam</span>
                </p>
              </div>
            </div>
          </div>

          {/* Vertical Side Card */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] mb-4">
                <img
                  alt="Workspace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfRtxPD62g2kM2U57DWjH6he8L5My06zxhon_ziZqNrCCHvJxyq3JuK4bRVa5xB-sFIASgt7GR20WKPxdMeZ4gT2sa8p_YV0HQSOJTGX6ql8_RlRAz4mrhgygrfSvKHgOuacsuxTnQKlT8J5sRfpb3ST-6LoXi8A9ILYYzCfj0KRyy_lk1cPffNxGcuI4xwWeEMYGA_hquycfZazQ9o1lnHvceRy4BD9NgOlIghkvno3YvdxveUk0QvZWWpddt3_aO7OERVKGiMSRV"
                />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Co-working</p>
                  <p className="font-bold text-on-surface">Ruang Kreatif</p>
                </div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-on-surface">Kolektif Space</h4>
                  <p className="font-bold text-primary">
                    Rp 150rb<span className="text-[10px] font-normal text-on-surface-variant">/hari</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary-container p-6 rounded-xl text-on-primary relative overflow-hidden group cursor-pointer">
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 opacity-80">Rekomendasi</p>
                <h4 className="font-headline font-bold text-xl leading-tight mb-4">
                  Pengalaman eksklusif hanya untuk Anda.
                </h4>
                <button className="bg-white text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                  Pelajari
                </button>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[120px] opacity-10 rotate-12">
                auto_awesome
              </span>
            </div>
          </div>

          {/* Grid Rows */}
          <div className="md:col-span-4 group cursor-pointer">
            <div className="relative rounded-xl overflow-hidden aspect-square mb-4">
              <img
                alt="Meeting Room"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOVdsaE__75W5WM3zEK95AFi-Ispkyyq1cG2bFdRn0ArkWzNjOKl1F9Ug6uZBmbrTLYFhYEfrwGsqkspUWqlUz6of6H18nNH0deBALW87dnqzrO3tjIuVJ65COVaelGKhg_jQsYXIEsTHyB4hdbcyyG0iA-S0vltkdMx-0no2p6HnqIhwH5YhtIL_7Q-fQYSP4pTdy-8CRYcg1FOnuwmFy6RdQWIzQM-VF7lmXj2-6cSFbPdp2RSEeEp9e1-ZBgaRFWgwtu65Wg5ll"
              />
            </div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Meeting Room</span>
              <div className="flex items-center text-[11px] font-bold">
                <span className="material-symbols-outlined text-[14px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>{' '}
                4.7
              </div>
            </div>
            <h4 className="font-bold text-on-surface mb-1">The Boardroom Menteng</h4>
            <p className="text-sm font-bold text-on-surface">
              Rp 450.000<span className="font-normal text-on-surface-variant">/jam</span>
            </p>
          </div>

          <div className="md:col-span-4 group cursor-pointer">
            <div className="relative rounded-xl overflow-hidden aspect-square mb-4">
              <img
                alt="Event Hall"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA33vGsFpX2vaNPXo3GsGLprn5QATUWBv_uV6DYIjIA3yyc2gScS3okaDxSBomw75nUf-ZfR6-Cp8WVU4iN1k5mAqiuNoK-_nnjg7SfcJvRcsL3ChJBLpcm9S5o9MJr3NJD8ZwDEnCrxJwq_svECcVTbbKOb4BcHFWOkq0YbUP0rEgLy7sw2yS4rXN0sTm2OaCxxwyKb4OOiCZ54nVh5kdytdmWBjhHwk-akoQ0CLA4oWGd2c2h1iEVVr2Ykw4OYOOgJi7EEMJ9jReM"
              />
            </div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Ballroom</span>
              <div className="flex items-center text-[11px] font-bold">
                <span className="material-symbols-outlined text-[14px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>{' '}
                5.0
              </div>
            </div>
            <h4 className="font-bold text-on-surface mb-1">Lumina Grand Hall</h4>
            <p className="text-sm font-bold text-on-surface">
              Rp 12.000.000<span className="font-normal text-on-surface-variant">/sesi</span>
            </p>
          </div>

          <div className="md:col-span-4 group cursor-pointer">
            <div className="relative rounded-xl overflow-hidden aspect-square mb-4">
              <img
                alt="Garden Space"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAYRp-fmIt1lv-KqHpVIwBsRdl2YR6NeTrxI0mNIZon4qihr2PwE_jjcoyGDRRLc9RIHiMxisXNzEQL9FTI5AVpAJ9ee4pL8mXfuGdvbKxQpFfmonDu4DXwj9o6Vk2kvoQhGqaj-R8TVlqux7VZsPJx5ZK2mowfWvGdnK6iHKi5aKBy4WWQPR79VYVsFpKttwrfn82adlAZySzLiH-EM-bbInLT8FmLtPmGgreWQjD45Khom8MdqKO8VS0crC3gPs3T5b0RyT__BJH"
              />
            </div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Outdoor</span>
              <div className="flex items-center text-[11px] font-bold">
                <span className="material-symbols-outlined text-[14px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>{' '}
                4.8
              </div>
            </div>
            <h4 className="font-bold text-on-surface mb-1">Serenity Garden Kemang</h4>
            <p className="text-sm font-bold text-on-surface">
              Rp 3.200.000<span className="font-normal text-on-surface-variant">/sesi</span>
            </p>
          </div>
        </section>
      </main>

      {/* Map Toggle Mobile FAB */}
      <button className="md:hidden fixed bottom-24 right-6 bg-on-secondary-fixed text-on-secondary-fixed-variant px-6 py-4 rounded-full shadow-lg flex items-center gap-3 active:scale-95 transition-transform z-40">
        <span className="material-symbols-outlined">map</span>
        <span className="font-label text-[11px] font-bold uppercase tracking-widest">Peta</span>
      </button>

      <BottomNavBar />
    </>
  );
}
