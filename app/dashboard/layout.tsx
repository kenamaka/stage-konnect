// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FiHome, FiUsers, FiFileText, FiPlusCircle } from "react-icons/fi";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const pathname = usePathname();

//   const navItems = [
//     { name: "Dashboard", href: "/dashboard", icon: FiHome },
//     { name: "Members", href: "/dashboard/members", icon: FiUsers },
//     { name: "Activities", href: "/dashboard/blogs", icon: FiFileText },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* 🖥 Sidebar (Desktop only) */}
//       <aside className="hidden md:flex flex-col w-64 bg-white shadow-md p-4">
//         <h2 className="text-xl font-bold mb-6">CMS</h2>

//         <nav className="space-y-3">
//           {navItems.map((item) => {
//             const Icon = item.icon;
//             const active = pathname === item.href;

//             return (
//               <Link
//                 key={item.name}
//                 href={item.href}
//                 className={`flex items-center gap-3 p-2 rounded-lg ${
//                   active ? "bg-black text-white" : "hover:bg-gray-100"
//                 }`}
//               >
//                 <Icon size={18} />
//                 {item.name}
//               </Link>
//             );
//           })}

//           {/* Quick actions */}
//           <div className="pt-4 border-t mt-4 space-y-2">
//             <Link
//               href="/dashboard/members/create"
//               className="block text-sm text-gray-500 hover:text-black"
//             >
//               + Add Member
//             </Link>

//             <Link
//               href="/dashboard/blogs/create"
//               className="block text-sm text-gray-500 hover:text-black"
//             >
//               + Add Activity
//             </Link>
//           </div>
//         </nav>
//       </aside>

//       {/* 📄 Main Content */}
//       <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-20 md:pb-6">
//         {children}
//       </main>

//       {/* 📱 Bottom Nav (Mobile only) */}
//       <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md flex justify-around py-2 md:hidden">
//         {navItems.map((item) => {
//           const Icon = item.icon;
//           const active = pathname === item.href;

//           return (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={`flex flex-col items-center text-xs ${
//                 active ? "text-black" : "text-gray-400"
//               }`}
//             >
//               <Icon size={20} />
//               {item.name}
//             </Link>
//           );
//         })}

//         {/* ➕ Quick Create Button */}
//         <Link
//           href="/dashboard/blogs/create"
//           className="flex flex-col items-center text-xs text-blue-500"
//         >
//           <FiPlusCircle size={22} />
//           Create
//         </Link>
//       </nav>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiUsers, FiFileText, FiPlusCircle } from "react-icons/fi";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: FiHome },
    { name: "Members", href: "/dashboard/members", icon: FiUsers },
    { name: "Activities", href: "/dashboard/blogs", icon: FiFileText },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 🖥 Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-64 bg-white shadow-md p-4">
        {/* Top */}
        <div>
          <div className="w-18 h-16 mb-6 flex items-center cursor-pointer">
            <img
              alt="logo"
              src="/images/logo.png"
              className="w-full h-auto object-contain"
            />
          </div>

          <nav className="space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 p-2 rounded-lg text-[#02025f] ${
                    active ? "bg-[#02025f] text-white" : "hover:bg-gray-100"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* 👤 Admin Profile */}
        <div className="flex items-center gap-3 border-t pt-4">
          <img
            src="/images/m2.jpg" // replace later with real image
            alt="Admin"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold">Ayo</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </aside>

      {/* 📄 Main Section */}
      <div className="flex-1 flex flex-col">
        {/* 🔝 Top Header */}
        <header className="bg-white shadow-sm px-4 md:px-6 py-3 flex justify-between items-center">
          <h1 className="text-lg md:text-xl text-[#02025f] font-semibold">
            Welcome, Ayo 👋
          </h1>

          {/* Optional right side */}
          <div className="flex items-center gap-3 border-t pt-4">
            <img
              src="/images/m1.jpeg" // replace later with real image
              alt="Admin"
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>

          {/* <div className="text-sm text-gray-500">CMS Panel</div> */}
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-20 md:pb-6">
          {children}
        </main>
      </div>

      {/* 📱 Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md flex justify-around py-2 md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center text-gray-800 text-xs ${
                active ? "text-black" : "text-gray-400"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}

        <Link
          href="/dashboard/blogs/create"
          className="flex flex-col items-center text-xs text-[#02025f]"
        >
          <FiPlusCircle size={22} />
          Create
        </Link>
      </nav>
    </div>
  );
}
