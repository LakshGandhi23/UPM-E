"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { name: "Home", href: "/" },
  { name: "Citizen Services", href: "/citizen-services" },
  { name: "Business Services", href: "/business-services" },
  { name: "Documents", href: "/documents" },
  { name: "Forms", href: "/forms" },
  { name: "Search", href: "/search" },
  { name: "Track Application", href: "/track-application" },
  { name: "Login", href: "/login" },
  { name: "Help", href: "/help" },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="classic-nav">
      <div className="max-w-full px-2 py-1">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="classic-logo text-sm sm:text-base">UPM eCenter</div>
            <div className="text-xs text-gray-600 hidden sm:block">Version 2.1 | Build 20010115</div>
          </div>
          <div className="flex flex-wrap gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`classic-button text-xs ${pathname === item.href ? "bg-blue-200 border-blue-400" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
