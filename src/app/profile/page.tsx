import BottomNavBar from '@/components/BottomNavBar';

export default function Profile() {
  return (
    <>
      <header className="bg-[#f8f9fa] dark:bg-gray-900 bg-opacity-80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-4">
            <button className="text-[#484554] dark:text-gray-400 active:scale-95 duration-200">
              <span className="material-symbols-outlined" data-icon="menu">menu</span>
            </button>
            <h1 className="text-2xl font-extrabold text-[#451ebb] dark:text-[#5d3fd3] tracking-tight font-headline">Reserveo</h1>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-primary/10">
              <img
                alt="Foto Profil Pengguna"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuubl67undP7CDEcRaBY0fHhfztzjiR_XDw3VPeAJkqmj56VVh0lbhnjPZyl-GRtOsM4OjPlrK1c1dtPIHOi5-qScsjU33gRoso1uQfVdIIqDXSVssRWgpJ-taUq2N2QvK7ZL9xYjvPhK2oYl7VKUWc6pMZYYxizwL_6nnSMe114NksNOYdX-V9jPAr_nHtlYmPpkZO4YH-CAcVj3cGSvI5u7V6eyq_wbo1IqJH-JaXOiyn_SE0qxviaqy61qZr5HlSgo_ZUiIcRAc"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto">
        {/* Profile Header Section */}
        <section className="mb-10 text-center md:text-left md:flex md:items-center md:gap-8">
          <div className="relative inline-block md:block">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-xxl overflow-hidden shadow-lg mx-auto md:mx-0">
              <img
                alt="Foto Profil"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2MRFRVEAcOF74SqLEVKRpd9Q_4dV-cU2Al2ok4vePQ7MELutp-VsOrZnHqkO7RJK-a600jxNwh4wdDSYUdlv2EyeO6If5CD0XyMTTtBv7bKfEeCgnqXhxTLclVFU0mwAX_NQl1C8IrQDclMW4R7eaHUiUL2hP1-LOVHIospItsdyYAdGerlnzzyHG8LTwCzy7w4nWMN09HcCbn2aNwJETTa-epbt33c1dRKB1t74WCX6XdHe24siSjoNPdbVEAo1Fspt411sKtASY"
              />
            </div>
            <button className="absolute -bottom-2 -right-2 bg-primary text-on-primary p-2 rounded-full shadow-md hover:opacity-90 transition-opacity active:scale-90 duration-200">
              <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span>
            </button>
          </div>
          <div className="mt-6 md:mt-0">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-on-surface">Aditya Pratama</h2>
            <p className="text-on-surface-variant font-medium mt-1">aditya.pratama@email.com</p>
            <div className="mt-4 inline-flex items-center px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold font-label tracking-wider uppercase">
              Elite Member
            </div>
          </div>
        </section>

        {/* Account Management Section */}
        <section className="mb-8">
          <h3 className="text-[0.75rem] font-medium font-label uppercase tracking-[0.05em] text-on-surface-variant mb-4 px-2">
            Manajemen Akun
          </h3>
          <div className="bg-surface-container-lowest rounded-xxl overflow-hidden">
            {/* List Item 1 */}
            <button className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors duration-200 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="payments">payments</span>
                </div>
                <span className="font-semibold text-on-surface">Metode Pembayaran</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
            </button>
            {/* List Item 2 */}
            <button className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors duration-200 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="history">history</span>
                </div>
                <span className="font-semibold text-on-surface">Riwayat Pemesanan</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Support & Application Section */}
        <section className="mb-10">
          <h3 className="text-[0.75rem] font-medium font-label uppercase tracking-[0.05em] text-on-surface-variant mb-4 px-2">
            Dukungan &amp; Aplikasi
          </h3>
          <div className="bg-surface-container-lowest rounded-xxl overflow-hidden">
            {/* List Item 1 */}
            <button className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors duration-200 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" data-icon="help">help</span>
                </div>
                <span className="font-semibold text-on-surface">Pusat Bantuan</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
            </button>
            {/* List Item 2 */}
            <button className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors duration-200 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" data-icon="settings">settings</span>
                </div>
                <span className="font-semibold text-on-surface">Pengaturan</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Logout Action */}
        <button className="w-full py-4 rounded-full border border-error/20 text-error font-bold flex items-center justify-center gap-2 hover:bg-error/5 active:scale-95 duration-200 transition-all mb-12">
          <span className="material-symbols-outlined" data-icon="logout">logout</span>
          Keluar
        </button>

        {/* App Version Footer */}
        <footer className="text-center pb-12">
          <p className="text-xs font-medium font-label tracking-widest text-on-surface-variant uppercase opacity-40">
            Reserveo App Version 2.4.0 (Build 108)
          </p>
        </footer>
      </main>

      <BottomNavBar />
    </>
  );
}
