import Link from 'next/link';

interface TopAppBarProps {
  title?: string;
  showBackIcon?: boolean;
  showMenuIcon?: boolean;
  rightAction?: React.ReactNode;
  transparent?: boolean;
  profilePicUrl?: string;
  className?: string;
}

export default function TopAppBar({
  title = "Reserveo",
  showBackIcon = false,
  showMenuIcon = true,
  rightAction,
  transparent = false,
  profilePicUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuDZJzhe-yIgTMwTFUMb-wfzijrCaAUXjEEmd0ryOhmxqs2Si5lD66QeicQIJaBhVJrVm_RFTuvrMIpIkHhAbuWintvrfsAyDG-XC2-HGXTBvO2ThKQI7PyPAYrUZCU3JGKaFxN1l9tzhfA99fAb4H5UQsJhWB389VOQpa-ipwUiikJHTB0jxd0o_JHRGyp60qAlfesfTD1TVA3LTteHjYo5lvoBboL6NU_B_wntmxfCfwZccnvXMnGEain3dthiKGervfo_Otr3joYc",
  className = "",
}: TopAppBarProps) {
  const bgClass = transparent
    ? "bg-[#f8f9fa]/80 backdrop-blur-xl shadow-[0px_12px_32px_rgba(25,28,29,0.06)]"
    : "bg-[#f8f9fa] dark:bg-gray-900 bg-opacity-80 backdrop-blur-xl shadow-sm dark:shadow-none";

  return (
    <header className={`fixed top-0 w-full z-50 ${bgClass} ${className}`}>
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
        <div className="flex items-center gap-4">
          {showBackIcon && (
            <button className="active:scale-95 duration-200 text-[#484554] dark:text-gray-400">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          )}
          {showMenuIcon && !showBackIcon && (
            <button className="active:scale-95 duration-200 text-[#484554] dark:text-gray-400">
              <span className="material-symbols-outlined">menu</span>
            </button>
          )}
          <h1 className="text-2xl font-extrabold text-[#451ebb] dark:text-[#5d3fd3] tracking-tight font-headline">
            {title}
          </h1>
        </div>

        {rightAction ? (
          <div className="flex items-center gap-4">{rightAction}</div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-6 mr-6">
              <Link className="text-[#451ebb] dark:text-[#5d3fd3] font-medium transition-opacity hover:opacity-80" href="/">Beranda</Link>
              <Link className="text-[#484554] dark:text-gray-400 font-medium transition-opacity hover:opacity-80" href="/explore">Eksplorasi</Link>
              <Link className="text-[#484554] dark:text-gray-400 font-medium transition-opacity hover:opacity-80" href="/bookings">Pesanan</Link>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/10">
              <img alt="Foto Profil Pengguna" src={profilePicUrl} className="w-full h-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
