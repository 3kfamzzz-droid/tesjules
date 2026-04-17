import TopAppBar from '@/components/TopAppBar';

export default function Checkout() {
  return (
    <>
      <TopAppBar showBackIcon={true} showMenuIcon={false} />
      <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Checkout Details */}
          <div className="lg:col-span-7 space-y-8">
            <section>
              <h2 className="font-headline font-bold text-3xl tracking-tight mb-2">Selesaikan Pesanan</h2>
              <p className="text-on-surface-variant">Pastikan detail reservasi Anda sudah benar sebelum melanjutkan pembayaran.</p>
            </section>

            {/* Bento Style Detail Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Property Summary Card */}
              <div className="md:col-span-2 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-soft-lift flex flex-col md:flex-row">
                <div className="w-full md:w-48 h-48 md:h-auto overflow-hidden">
                  <img
                    alt="Property Image"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6_57qkjwgsW_yTGVQzEoeT6km6c4fJs7bNlOF1CYKcfW_xvqS5Gnc1eSsypVTXmF-fPY0PMUzwYHdfdD6U1cBK7Ff6DvMDE6eiWd5iMMQ2im91tZAj7jxzZnQpZwqseK7lvdiUs1YuCCl8k1CFKkS1CYjbhLx9L4dFnz773NfiHil3yjzctv1AgrHh7sbwZ16Ql134ztu8AXu56XkeT9pudNruL83IBwenhpLa7sUxXJq5gN8ND7VZHWG7Yc9VICdGZSI7I-MqU2s"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <span className="font-label text-[10px] uppercase tracking-[0.05em] font-medium text-primary mb-2">
                    Premium Stay
                  </span>
                  <h3 className="font-headline font-bold text-xl mb-1">The Serene Villa &amp; Spa</h3>
                  <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Ubud, Bali</span>
                  </div>
                </div>
              </div>

              {/* Date & Time Card */}
              <div className="bg-surface-container-low p-6 rounded-2xl space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span className="font-bold text-sm uppercase tracking-wider">Tanggal</span>
                </div>
                <p className="font-headline font-bold text-lg">24 - 26 Okt 2024</p>
                <p className="text-on-surface-variant text-sm">2 Malam, 1 Kamar Deluxe</p>
              </div>

              {/* Guest Details Card */}
              <div className="bg-surface-container-low p-6 rounded-2xl space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <span className="material-symbols-outlined">person</span>
                  <span className="font-bold text-sm uppercase tracking-wider">Tamu</span>
                </div>
                <p className="font-headline font-bold text-lg">Bambang Wijaya</p>
                <p className="text-on-surface-variant text-sm">bambang.w@example.com</p>
              </div>
            </div>

            {/* Payment Methods Section */}
            <section className="space-y-4">
              <h3 className="font-headline font-bold text-xl">Metode Pembayaran</h3>
              <div className="grid grid-cols-1 gap-3">
                {/* Option 1 */}
                <label className="group relative flex items-center p-4 bg-surface-container-lowest rounded-2xl border-2 border-transparent cursor-pointer hover:border-primary-container transition-all">
                  <input defaultChecked className="hidden peer" name="payment" type="radio" />
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">credit_card</span>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="font-bold">Kartu Kredit/Debit</p>
                    <p className="text-sm text-on-surface-variant">Visa, Mastercard, JCB</p>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-primary peer-checked:bg-primary flex items-center justify-center transition-colors">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100"></div>
                  </div>
                </label>

                {/* Option 2 */}
                <label className="group relative flex items-center p-4 bg-surface-container-lowest rounded-2xl border-2 border-transparent cursor-pointer hover:border-primary-container transition-all">
                  <input className="hidden peer" name="payment" type="radio" />
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">account_balance_wallet</span>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="font-bold">Dompet Digital</p>
                    <p className="text-sm text-on-surface-variant">GoPay, OVO, ShopeePay</p>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-primary peer-checked:bg-primary flex items-center justify-center transition-colors">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100"></div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Price Summary */}
          <aside className="lg:col-span-5 sticky top-24">
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-soft-lift space-y-6">
              <h3 className="font-headline font-bold text-xl">Ringkasan Pesanan</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>Biaya Reservasi</span>
                  <span className="font-medium text-on-surface">Rp 2.450.000</span>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>Biaya Layanan</span>
                  <span className="font-medium text-on-surface">Rp 125.000</span>
                </div>
                <div className="h-px bg-surface-container-high w-full"></div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total Bayar</span>
                  <span className="font-headline font-extrabold text-2xl text-primary">Rp 2.575.000</span>
                </div>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl flex gap-3">
                <span className="material-symbols-outlined text-tertiary">info</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Dengan menekan tombol di bawah, Anda menyetujui <a className="text-primary font-semibold underline" href="#">Syarat dan Ketentuan</a> serta Kebijakan Privasi Reserveo.
                </p>
              </div>

              <button className="w-full py-4 px-8 bg-gradient-to-r from-[#451ebb] to-[#5d3fd3] text-white font-bold rounded-full hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 group">
                <span>Bayar Sekarang</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-on-surface-variant text-xs font-medium uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                  lock
                </span>
                Pembayaran Aman &amp; Terenkripsi
              </div>
            </div>

            {/* Secondary confirmation card */}
            <div className="mt-6 p-6 bg-tertiary-fixed text-on-tertiary-fixed rounded-2xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined">verified</span>
                <h4 className="font-bold">Konfirmasi Instan</h4>
              </div>
              <p className="text-sm opacity-80 leading-relaxed">
                E-tiket akan dikirimkan ke email Anda segera setelah pembayaran berhasil diverifikasi oleh sistem kami.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
