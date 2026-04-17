import BottomNavBar from '@/components/BottomNavBar';

export default function Bookings() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fa] dark:bg-gray-900 bg-opacity-80 backdrop-blur-xl shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#484554] dark:text-gray-400 cursor-pointer active:scale-95 duration-200" data-icon="menu">menu</span>
            <span className="text-2xl font-extrabold text-[#451ebb] dark:text-[#5d3fd3] tracking-tight font-['Manrope']">Reserveo</span>
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              alt="Foto Profil Pengguna"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbn4znWsdHDi1BkYhmAGl6-5lnsNG-5YRy54XHM4RjWJMShN0R_QBEuRXFNXjAy7f3j86atoURYhXsGmElCO2gfB16JJl6-y42Q3yUPSVHPBUgF4mhpjXxZ0B2bwO9xsarGUCHYOzkP8Q481DadQIeW1duGz8pv-1H7uN9VUU5aF_QzmIT0E6l70J2SBlljdOsB30KZ1XNgqbQH13e5EoXfQ96-82lZkPFx-HYmwRR6Cq1oeXJg4bZh3gcI8eYpI7PoqCsK1aKCgk5"
            />
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-screen-xl mx-auto pb-32">
        {/* Section Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Pesanan Saya</h1>
          <p className="text-on-surface-variant text-sm tracking-wide font-medium">Kelola reservasi dan pengalaman Anda</p>
        </div>

        {/* Tab Navigation (Editorial Style) */}
        <div className="flex gap-8 mb-10 border-b border-outline-variant/15">
          <button className="pb-4 text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary font-headline">
            Mendatang
          </button>
          <button className="pb-4 text-sm font-bold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors font-headline">
            Riwayat
          </button>
        </div>

        {/* Bookings List: Bento/Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Booking Card 1 */}
          <div className="group relative flex flex-col bg-surface-container-lowest rounded-[1.5rem] overflow-hidden transition-all duration-300 hover:shadow-xl">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEtsE02SPGXt77kfwSxYsallBZGKBXd5V7y8qxzi8UUXt42ZGnEw2cWn_mD4aJDqJ_WGOz5M-q9ZGBhMoDaRYFgV1SMWz-Cuf8ntogQ8s1NnMDzXoUvtuEgae9eUBhNoadWM-WV5jOm-imU4nUDESAmwiotEM2R_w42FFm1aFZCbgt2WjSnWefPaUiRCOPwRX22jyS9sFaExd364Z3whxzFDf4vZQpTUxJE9-AApLzgSy-279XmsvhugTHwjN5XsGgaSGtPb9Fv0Zw"
              />
              <div className="absolute top-4 left-4 bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">
                Terkonfirmasi
              </div>
            </div>
            <div className="p-6 -mt-12 mx-4 mb-4 relative z-10 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Lumina Sky Dining</h3>
                  <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-[16px]" data-icon="calendar_today">calendar_today</span>
                    <span>24 Okt 2023 • 19:00</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3 px-4 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full text-xs font-semibold tracking-wide active:scale-95 transition-all">
                  Lihat Tiket
                </button>
              </div>
            </div>
          </div>

          {/* Booking Card 2 */}
          <div className="group relative flex flex-col bg-surface-container-lowest rounded-[1.5rem] overflow-hidden transition-all duration-300 hover:shadow-xl">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJl7x5MlC1Gow17V0C17Vy02JpYvv33Tf5Vzc5hSleehgnJb952KxKcWQO7UuZkgQRRVYTUz5AnQPh85kQ1PvRx08SdRSa0bFouDIU2pA26qhN5MUS6EVtHkTOULmhdwqsYRuqGZ4Enp9cuwTmDj5I32AFuABb86SgGBRwHQYx679LTO_yHJ3_Z56yORINYqieNf4OwF23NKuFojLHHj8miBxlN1pEG3BoP_8f2KNTiNJGLI463sfwjIPwC1MHJjL6uot6OtKRDmW7"
              />
              <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">
                Sisa 2 Hari
              </div>
            </div>
            <div className="p-6 -mt-12 mx-4 mb-4 relative z-10 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Zen Garden Spa</h3>
                  <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                    <span className="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
                    <span>26 Okt 2023 • 14:00</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3 px-4 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full text-xs font-semibold tracking-wide active:scale-95 transition-all">
                  Lihat Tiket
                </button>
              </div>
            </div>
          </div>

          {/* Empty State Context */}
          <div className="hidden lg:flex flex-col items-center justify-center bg-surface-container-low rounded-[1.5rem] border-2 border-dashed border-outline-variant/30 p-12 text-center opacity-60">
            <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl text-on-surface-variant" data-icon="add_circle">add_circle</span>
            </div>
            <h4 className="font-headline text-lg font-bold text-on-surface mb-2">Ingin mencoba hal baru?</h4>
            <p className="text-sm text-on-surface-variant max-w-[200px]">Temukan tempat terbaik untuk akhir pekan Anda berikutnya.</p>
          </div>
        </div>

        {/* History Preview (Subtle Section) */}
        <section className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-on-surface font-headline">Riwayat Terbaru</h2>
            <a className="text-primary font-bold text-sm uppercase tracking-widest hover:opacity-80 transition-opacity" href="#">Lihat Semua</a>
          </div>
          <div className="space-y-4">
            {/* History Item 1 */}
            <div className="flex items-center gap-6 p-4 bg-surface-container-lowest rounded-[1.5rem] border border-outline-variant/5 hover:bg-surface-container-low transition-colors">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFRKAIGg1KV03vzW7BzIdHg8dCBb7lYvNOOhrz49LF5ubqYOzLIgQdE88MoxK6YCLHXxYDR4hmeKUW1J8r08osI9ByLYOY6dVEz9RY_9iNo_XmK-p3hQO3Xwyqj90aCF_Wd35YvXGNnxVr8QMKWJ7-Z8MdNbOWukzLsU-6FFVP0n3rtJ0njOiBKpGh4TtgY-O3Ra66TpNz7Z-4Fgq3vzjyOA_2WjXU97Gay1JXVb4noPXIFLBplMlF8M4AjjHUy7PKfEWfIivb2y3L"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant px-2 py-0.5 bg-surface-container-high rounded">Selesai</span>
                </div>
                <h4 className="font-bold text-on-surface">The Coffee Collective</h4>
                <p className="text-xs text-on-surface-variant">12 Okt 2023 • 09:30</p>
              </div>
              <button className="px-6 py-2.5 rounded-full border border-primary text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary/5 transition-colors">
                Pesan Lagi
              </button>
            </div>

            {/* History Item 2 */}
            <div className="flex items-center gap-6 p-4 bg-surface-container-lowest rounded-[1.5rem] border border-outline-variant/5 hover:bg-surface-container-low transition-colors">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg1hSvFl9mMe6Coswz5TPTu7xAOT21HO0Cq-No9IW4Zy43EK8u9R9jdxHX8xFYYOiYLVzFKGsomjDZ0ehVBsxojKHwbZnZ3Ae2h21Go_93uzJ8852YLNsh_VF-V0yg9pJsplPIj028Aby96CXlZfF4a1xcDwiAMQpl9ghXTc7C3A9sfNoHsrFHDFXcFYRt2q2zlePsWOSDAvM6pfJuKE5DasZaVtmr4A6GmfaruzJyFswy-eUkfLBcyIRHydLVsIyfOLfFalRr2MTl"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant px-2 py-0.5 bg-surface-container-high rounded">Selesai</span>
                </div>
                <h4 className="font-bold text-on-surface">Iron Paradise Gym</h4>
                <p className="text-xs text-on-surface-variant">08 Okt 2023 • 17:00</p>
              </div>
              <button className="px-6 py-2.5 rounded-full border border-primary text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary/5 transition-colors">
                Pesan Lagi
              </button>
            </div>
          </div>
        </section>

      </main>

      <BottomNavBar />
    </>
  );
}
