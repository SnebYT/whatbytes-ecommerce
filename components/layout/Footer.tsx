import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-gray-300">
            &copy; {new Date().getFullYear()} Whatbytes E-commerce. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center space-x-6 text-sm text-gray-300">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
