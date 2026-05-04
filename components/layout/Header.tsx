import Link from 'next/link';
import { ShoppingCart, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-[#003366] text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Whatbytes
        </Link>
        <div className="hidden sm:flex flex-1 max-w-md mx-4 relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full py-2 pl-4 pr-10 rounded-full text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600">
            <Search size={20} />
          </button>
        </div>
        <Link href="/cart" className="relative flex items-center p-2 hover:bg-blue-800 rounded-full transition-colors">
          <ShoppingCart size={24} />
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full border-2 border-[#003366]">
            3
          </span>
        </Link>
      </div>
      <div className="sm:hidden px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full py-2 pl-4 pr-10 rounded-full text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600">
            <Search size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
