export default function Payment() {
  return (
    <>
      {/* Top App Bar - Transactional mode: Suppression of Nav Shell active */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl flex items-center justify-between px-6 h-16 shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
        <div className="flex items-center gap-4">
          <button className="active:scale-95 transition-transform text-violet-700">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
          </button>
          <h1 className="font-manrope font-bold text-lg tracking-tight text-on-surface">Pembayaran</h1>
        </div>
        <div className="font-manrope font-black text-violet-700 tracking-tighter text-lg">Reserveo</div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-md mx-auto">
        {/* Order Summary Section */}
        <section className="mb-8">
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0px_12px_32px_rgba(25,28,29,0.03)] flex flex-col gap-4 overflow-hidden relative">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-surface-container-high overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXPVkEdeij3tVfvzmDvytAPecNlaEhjlM6Cs311TfJExXBL8OVrD-loMSO0bqaSFlG6NYoEyXohtAISV9ks3_HxLotqVNPmUH9m7iWremrDE3Wa9UpFKPoiqSvsf-o83Sq44Cqqcj4ImYzAm51OTbXAFdqFs81mXxPpf5Xufz4IambdOLH8eLPMHXlEm2b6kg8JujcQXnSLZ-DNShEeusXiJxttJsV7IZ-_VfvFYl1Kc7iP2Db4SPw6gkEMXlU6yCTvsdMwtwlKpHe"
                />
              </div>
              <div>
                <h2 className="text-on-surface font-headline font-bold text-lg">Elite Padel Club</h2>
                <div className="flex items-center gap-1 text-on-surface-variant text-sm mt-0.5">
                  <span className="material-symbols-outlined text-base" data-icon="location_on">location_on</span>
                  <span>Jakarta Selatan</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="bg-surface-container-low p-3 rounded-xl">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Tanggal</p>
                <p className="text-sm font-bold text-on-surface">24 Okt 2023</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-xl">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant mb-1">Waktu</p>
                <p className="text-sm font-bold text-on-surface">19:00 - 21:00</p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Method Selection */}
        <section className="mb-8">
          <h3 className="font-headline font-bold text-base mb-4 px-1">Metode Pembayaran</h3>
          <div className="space-y-3">
            {/* Option: E-wallet Active */}
            <div className="bg-surface-container-lowest rounded-2xl p-4 flex items-center justify-between border-2 border-primary/20 shadow-sm transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-violet-50 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="account_balance_wallet" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
                </div>
                <div>
                  <p className="font-bold text-sm">GoPay / OVO</p>
                  <p className="text-xs text-on-surface-variant">E-wallet dompet digital</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
              </div>
            </div>

            {/* Option: Credit Card */}
            <div className="bg-surface-container-lowest rounded-2xl p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined" data-icon="credit_card">credit_card</span>
                </div>
                <div>
                  <p className="font-bold text-sm">Kartu Kredit / Debit</p>
                  <p className="text-xs text-on-surface-variant">Visa, Mastercard, JCB</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-outline-variant"></div>
            </div>

            {/* Option: Bank Transfer */}
            <div className="bg-surface-container-lowest rounded-2xl p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined" data-icon="account_balance">account_balance</span>
                </div>
                <div>
                  <p className="font-bold text-sm">Transfer Bank</p>
                  <p className="text-xs text-on-surface-variant">BCA, Mandiri, BNI Virtual Account</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-outline-variant"></div>
            </div>
          </div>
        </section>

        {/* Price Breakdown */}
        <section className="mb-4">
          <h3 className="font-headline font-bold text-base mb-4 px-1">Rincian Harga</h3>
          <div className="bg-surface-container-low rounded-2xl p-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Sewa Lapangan (2 jam)</span>
              <span className="font-medium text-on-surface">Rp 300.000</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Biaya Layanan</span>
              <span className="font-medium text-on-surface">Rp 5.000</span>
            </div>
            <div className="pt-3 mt-3 border-t border-outline-variant/30 flex justify-between items-center">
              <span className="font-bold text-on-surface">Total Pembayaran</span>
              <span className="text-xl font-headline font-extrabold text-primary">Rp 305.000</span>
            </div>
          </div>
        </section>

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 text-on-surface-variant/60 py-4">
          <span className="material-symbols-outlined text-sm" data-icon="verified_user">verified_user</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em]">Keamanan Terjamin oleh Reserveo Secure</span>
        </div>
      </main>

      {/* Bottom Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl px-6 pt-4 pb-8 shadow-[0px_-12px_32px_rgba(25,28,29,0.06)] z-50">
        <div className="max-w-md mx-auto">
          <button className="w-full h-14 bg-gradient-to-br from-primary to-primary-container rounded-full text-white font-headline font-bold text-base shadow-lg shadow-primary/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2">
            <span>Bayar Sekarang</span>
            <span className="material-symbols-outlined text-xl" data-icon="chevron_right">chevron_right</span>
          </button>
        </div>
      </div>
    </>
  );
}
