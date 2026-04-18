"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiUsers, FiFileText, FiPlusCircle } from "react-icons/fi";
import SearchBar from "@/src/components/SearchBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", exact: true, icon: FiHome },
    { name: "Members", href: "/dashboard/members", icon: FiUsers },
    { name: "Posts", href: "/dashboard/blogs", icon: FiFileText },
    {
      name: "Create Users",
      href: "/dashboard/members/create",
      exact: true,
      icon: FiPlusCircle,
    },
    {
      name: "Create Post",
      href: "/dashboard/blogs/create",
      exact: true,
      icon: FiPlusCircle,
    },
  ];

  const isActive = (item: any) => {
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* 🖥 SIDEBAR */}
      <aside className="hidden md:flex flex-col justify-between w-64 bg-white shadow-md p-4">
        <div>
          {/* LOGO */}
          <div className="w-20 h-14 mb-6 flex items-center">
            <img
              src="/images/logo.png"
              alt="logo"
              className="w-full object-contain"
            />
          </div>

          {/* NAV */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 p-2 rounded-lg transition ${
                    active
                      ? "bg-[#02025f] text-white"
                      : "text-[#02025f] hover:bg-gray-100"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* ADMIN PROFILE */}
        <div className="flex items-center gap-3 border-t pt-4">
          <img
            src="/images/m2.jpg"
            alt="admin"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold">Ayo</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </aside>

      {/* 📄 MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="bg-white px-4 md:px-6 py-3 flex items-center gap-4 justify-between sticky top-0 z-40">
          <h1 className="text-lg md:text-xl font-semibold text-[#02025f]">
            Welcome 👋
          </h1>

          <div className="hidden md:block flex-1 max-w-md">
            <SearchBar />
          </div>

          <img
            src="/images/m1.jpeg"
            alt="admin"
            className="w-9 h-9 rounded-full object-cover"
          />
        </header>

        {/* MOBILE SEARCH */}
        <div className="md:hidden px-4 py-2 bg-white border-b sticky top-[56px] z-40">
          <SearchBar />
        </div>

        {/* CONTENT */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-24 md:pb-6">
          {children}
        </main>
      </div>

      {/* 📱 MOBILE NAV */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md flex justify-around py-2 md:hidden z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center text-xs transition ${
                active ? "text-[#02025f]" : "text-gray-400"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
