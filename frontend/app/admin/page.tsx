import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="font-body-md text-on-background antialiased overflow-x-hidden min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Top Navigation Bar */}
      <nav className="bg-slate-50/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-900 dark:text-slate-50 font-public-sans tracking-tight fixed top-0 w-full z-50 border-b border-slate-200 dark:border-slate-800 shadow-sm flex justify-between items-center px-4 md:px-8 py-3 max-w-full">
        <div className="flex items-center gap-4">
          <span className="text-xl font-black text-slate-900 dark:text-slate-50">CivicConnect India</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">Explore</Link>
          <Link href="/report" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">Report</Link>
          <Link href="/admin" className="text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-50 pb-1 font-bold">Admin</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/report" className="bg-primary text-white px-4 py-2 rounded-xl text-button font-button active:opacity-80 transition-all duration-200">
            Report Issue
          </Link>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-slate-600 cursor-pointer p-2 hover:bg-slate-100 rounded-full">notifications</span>
            <span className="material-symbols-outlined text-slate-600 cursor-pointer p-2 hover:bg-slate-100 rounded-full">account_circle</span>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 pt-[64px]">
        {/* Side Navigation Bar */}
        <aside className="hidden md:flex flex-col h-[calc(100vh-64px)] w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-4 gap-2 sticky top-[64px]">
          <div className="flex items-center gap-3 px-2 py-4 mb-2">
            <img className="w-10 h-10 rounded-full border border-slate-200" alt="Admin Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfmgpZBTDZihwMJ3uEksP3U_WDB4kpnhfw5Xvk5FdXIS1bFte0qvPgYFE9wiu0ESqYLEWMUHbvobM-T0rF5Vi6U7TMPVk7eEIrGh-x0RssYgqR-TXLejPzhrF_AUw4UqQcyYwYv0gAnJ9y44fgreX5zDQwaXPiz5D1GO576gzXAR0YMH5ycvqRxJa-X99rhsuY2KS3aEiE3o2GXc2Q8QrmL-dhpkP7WSzApredQAZXFJMtivzDCIjUvS6Vxj6meENwUDGAOlR07rFz" />
            <div>
              <h4 className="font-h3 text-sm font-bold text-slate-900">Civic Portal</h4>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Official Management</p>
            </div>
          </div>
          <nav className="flex-1 flex flex-col gap-1">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all rounded-md">
              <span className="material-symbols-outlined">map</span>
              <span className="font-body-sm font-medium">Overview Map</span>
            </Link>
            <Link href="/admin" className="flex items-center gap-3 px-3 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-md">
              <span className="material-symbols-outlined">assignment_late</span>
              <span className="font-body-sm font-medium">Issue Tracker</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all rounded-md">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-body-sm font-medium">Admin Panel</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all rounded-md">
              <span className="material-symbols-outlined">settings</span>
              <span className="font-body-sm font-medium">User Settings</span>
            </Link>
          </nav>
          <button className="mt-4 w-full py-3 bg-error text-white font-button text-sm rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">emergency_home</span>
            Emergency Dispatch
          </button>
          <div className="mt-auto pt-4 border-t border-slate-100">
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all rounded-md">
              <span className="material-symbols-outlined">help</span>
              <span className="font-body-sm font-medium">Help Center</span>
            </Link>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8">
          {/* Header & Filters Section */}
          <div className="max-w-container-max mx-auto mb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="font-h1 text-h1 text-on-surface mb-2">Pending Issues</h1>
                <p className="text-body-md text-slate-600 max-w-2xl">High-priority infrastructure and utility reports requiring immediate institutional response and resolution from local departments.</p>
              </div>
              <div className="flex items-center gap-2 bg-white p-1 rounded-full border border-slate-200 shadow-sm">
                <button className="px-6 py-2 bg-primary text-white rounded-full text-sm font-semibold transition-all">Pending</button>
                <button className="px-6 py-2 text-slate-500 hover:text-slate-800 rounded-full text-sm font-semibold transition-all">Resolved</button>
              </div>
            </div>
          </div>

          {/* Issues Bento Grid */}
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Severity 10 - Urgent */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 group">
                <img className="w-full h-full object-cover" alt="Issue" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApNc1zu8US2AwIfJY2eaaJP5gTDHTa115sPZ6VPdVlJ1sCOyQf5Dg03PlZVoC9zmPalg1sMmrEevinKC2fTI-JXLzONiQ6zZz6Edl-YQ1vvIAN3FwncR80KmWNfCL5AdXDQM65JJpJtqtfzHA1w7CFxsSE_Yyrf2JrNmjZyCw7N1P4w0AxXBnfTIv11aXN-V0DVepa7IBJtEyj9fCoUGf3qGuhH33EVGxfl8Zd4eVERef8SsOzlfw1LJ_rdnqJodTX3DkiqfG-gQIN" />
                <div className="absolute top-4 left-4">
                  <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-caps text-[10px] uppercase tracking-widest border border-red-500/20">Pending</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg shadow-sm border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-slate-500 leading-none">SEVERITY</p>
                  <p className="text-lg font-black text-error leading-tight">10</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-h3 text-lg text-slate-900 leading-tight">Main Sewerage Burst</h3>
                    <div className="flex items-center gap-1 text-slate-500 mt-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="text-xs font-medium">Bandra West, Link Road Junction</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-6">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">UTILITY</span>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">EMERGENCY</span>
                </div>
                <button className="mt-auto w-full py-3 bg-primary text-white rounded-xl font-button text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  Mark as Resolved
                </button>
              </div>
            </div>

            {/* Severity 8 - High */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 group">
                <img className="w-full h-full object-cover" alt="Issue" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnzbZ4qDc9UcZljs0auh8bmo60WFsXvkZMCtrOsvGYVC6yqAY8yXQvGhyRXdnK3jfRDblHzDSC3DcIpSJEtBfalNvAOaOp9U8ZVsT5eJnCv_xU-UIVvF35XmT_O-Z41MBRS0NyiGkfIKMN1oZ1zGVAHbRi8F-23V-nIkcKvVLmhf9Z1N8p-EfkcpNV3HnHEjTOps4G62MLMQAvopx-YDRxSIifALtd6jUDc7PVe92e4apn-syxXKnsbcRbDtO2QH7s1DBtrKO9zW_b" />
                <div className="absolute top-4 left-4">
                  <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-caps text-[10px] uppercase tracking-widest border border-red-500/20">Pending</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg shadow-sm border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-slate-500 leading-none">SEVERITY</p>
                  <p className="text-lg font-black text-error leading-tight">08</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-h3 text-lg text-slate-900 leading-tight">Hazardous Road Condition</h3>
                    <div className="flex items-center gap-1 text-slate-500 mt-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="text-xs font-medium">Outer Ring Road, Sector 4</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-6">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">ROADS</span>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">PUBLIC SAFETY</span>
                </div>
                <button className="mt-auto w-full py-3 bg-primary text-white rounded-xl font-button text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  Mark as Resolved
                </button>
              </div>
            </div>

            {/* Severity 7 - High */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 group">
                <img className="w-full h-full object-cover" alt="Issue" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYU78iQIXdF_4UNABkWqIVcGCxhCkjBrEZp2PnZUbOrcIcqS5soJ9knKz3ACO1KCkNh5QREALzzGIkl9tYMMo4OfA6fvzpogK-Ybqy5I8vm8LnuRroamkkwl43EkMaYbmdEK9f2t1cAM0HKMpr5vGx4I0iOCx8M6laXnmIY_q-3e15dTnqSMwVU13SNkS2I5eVB3Tro9Tv4-Zh2oanqlgdxzIAkvzlblNTBBBnVNQpEqwo5S9Bj6Z7NvL9UrnK9McUnOKStn7Ldhni" />
                <div className="absolute top-4 left-4">
                  <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-caps text-[10px] uppercase tracking-widest border border-red-500/20">Pending</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg shadow-sm border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-slate-500 leading-none">SEVERITY</p>
                  <p className="text-lg font-black text-amber-600 leading-tight">07</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-h3 text-lg text-slate-900 leading-tight">Multiple Streetlight Failure</h3>
                    <div className="flex items-center gap-1 text-slate-500 mt-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="text-xs font-medium">Hiranandani Gardens, Central Ave</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-6">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">LIGHTING</span>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">SECURITY</span>
                </div>
                <button className="mt-auto w-full py-3 bg-primary text-white rounded-xl font-button text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  Mark as Resolved
                </button>
              </div>
            </div>

            {/* Severity 5 - Medium */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 group">
                <img className="w-full h-full object-cover" alt="Issue" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPlzwg8NnCIXEpzLmg3pT6P0kVkeOuDgYJTvkpj23ZBQ2MbaLgCWNB2X3GY4v1HUtYyv_EyMw8CVPsdSCe2DoCPgXYHamaugn3UrYMvN6j9BpAdOkZmICWBe4LVpeg7Q28sZ8MqqzQ4urHjU-dEbPp8qnX8u_6p39dhYZ-FWQTa_uuk86hqkTAXgsMOoZ8rv5Q4GamfTHQJAc_YPLVKdYMS5IbIgdoCWEG4fhRdvhIqj5rVfOBVTVIyWIpYKJdoY9mwzFEcLQKvFbk" />
                <div className="absolute top-4 left-4">
                  <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-caps text-[10px] uppercase tracking-widest border border-red-500/20">Pending</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg shadow-sm border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-slate-500 leading-none">SEVERITY</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">05</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-h3 text-lg text-slate-900 leading-tight">Overflowing Disposal Unit</h3>
                    <div className="flex items-center gap-1 text-slate-500 mt-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="text-xs font-medium">Cyber City, Phase 2</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-6">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">SANITATION</span>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">HEALTH</span>
                </div>
                <button className="mt-auto w-full py-3 bg-primary text-white rounded-xl font-button text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  Mark as Resolved
                </button>
              </div>
            </div>

            {/* Severity 3 - Low */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow opacity-90 grayscale-[0.2]">
              <div className="relative h-48 group">
                <img className="w-full h-full object-cover" alt="Issue" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK7088HdTl4VcH4NVgDtHQIg2KTZTIHDJ4QIVgUQAi3ej2vtOoeeTkvfsKFl-DJX69RKSaCTVXiywpYz2jE9i5KlIMwxMu8vFOD5NrxETrcaWPjnygJswCTgSRh8_nFAlL0maHy92CIMYXbuvjWaKueRL30JpmIqS9hsCUo5USrYmdx6oR00Yr8ZQfqqAk9n_qrEPE8Fi6z9NFPTXPAZA5m36TalGvG41xDcaOFrF_1F__oLSRjA7ldlG2uR73QaqUYE_0c7dy46zo" />
                <div className="absolute top-4 left-4">
                  <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-caps text-[10px] uppercase tracking-widest border border-red-500/20">Pending</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg shadow-sm border border-slate-200 text-center">
                  <p className="text-[10px] font-bold text-slate-500 leading-none">SEVERITY</p>
                  <p className="text-lg font-black text-slate-600 leading-tight">03</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-h3 text-lg text-slate-900 leading-tight">Minor Wall Defacement</h3>
                    <div className="flex items-center gap-1 text-slate-500 mt-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="text-xs font-medium">Unity Park Entrance</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mb-6">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">ESTHETICS</span>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold">MAINTENANCE</span>
                </div>
                <button className="mt-auto w-full py-3 bg-primary text-white rounded-xl font-button text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  Mark as Resolved
                </button>
              </div>
            </div>

            {/* Add New Placeholder */}
            <div className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 bg-slate-50 hover:bg-white transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform mb-4">
                <span className="material-symbols-outlined text-3xl text-slate-400">add</span>
              </div>
              <p className="font-h3 text-lg text-slate-500">Create New Dispatch</p>
              <p className="text-sm text-slate-400 text-center mt-2">Manually enter an issue reported via offline channels</p>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Navigation Bar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 pb-safe md:hidden bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_6px_-1px_rgba(15,23,42,0.05)] rounded-t-xl">
        <Link href="/" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 transition-transform active:scale-95">
          <span className="material-symbols-outlined">explore</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest">Explore</span>
        </Link>
        <Link href="/report" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 transition-transform active:scale-95">
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest">Report</span>
        </Link>
        <Link href="/admin" className="flex flex-col items-center justify-center text-slate-900 dark:text-white scale-110 transition-transform active:scale-95">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest">Admin</span>
        </Link>
      </nav>

      {/* Footer */}
      <footer className="w-full py-8 px-4 mt-auto flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 z-10 relative">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold text-slate-900 dark:text-slate-50">CivicConnect India</span>
          <p className="text-xs font-public-sans text-slate-600 dark:text-slate-400">© 2024 National Utility Reporting Portal. Institutional Reliability & Security.</p>
        </div>
        <div className="flex gap-6">
          <Link href="#" className="text-xs font-public-sans text-slate-600 dark:text-slate-400 no-underline hover:text-slate-900 dark:hover:text-slate-200 transition-colors duration-200">Privacy Policy</Link>
          <Link href="#" className="text-xs font-public-sans text-slate-600 dark:text-slate-400 no-underline hover:text-slate-900 dark:hover:text-slate-200 transition-colors duration-200">Terms of Service</Link>
          <Link href="#" className="text-xs font-public-sans text-slate-600 dark:text-slate-400 no-underline hover:text-slate-900 dark:hover:text-slate-200 transition-colors duration-200">API Docs</Link>
          <Link href="#" className="text-xs font-public-sans text-slate-600 dark:text-slate-400 no-underline hover:text-slate-900 dark:hover:text-slate-200 transition-colors duration-200">Contact Support</Link>
        </div>
      </footer>
    </div>
  );
}
