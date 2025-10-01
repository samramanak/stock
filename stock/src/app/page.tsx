"use client";
import Image from "next/image";
import Link from "next/link";

export default function TechZone() {
  return (
    <main className="bg-gradient-to-b from-gray-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-indigo-600 italic">💻 TechZone</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-indigo-500">Home</Link></li>
            <li><Link href="#about" className="hover:text-indigo-500">About</Link></li>
            <li><Link href="#services" className="hover:text-indigo-500">Services</Link></li>
            <li><Link href="#contact" className="hover:text-indigo-500">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Banner) */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image src="/tech-banner.jpg" alt="Technology Banner" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">Innovating The Future</h2>
          <p className="text-xl italic">Explore the latest technology trends and solutions.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-indigo-600 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          TechZone is a hub for technology enthusiasts and businesses.  
          We provide insights, solutions, and updates about the ever-evolving world of technology.  
          From AI innovations to web solutions, we cover it all.
        </p>
      </section>

      {/* Services Section with 2 Pictures */}
      <section id="services" className="container mx-auto py-20">
        <h2 className="text-4xl font-bold italic text-indigo-600 text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Pic 1 */}
          <Image src="/tech1.jpg" alt="Technology 1" width={600} height={400} className="rounded-2xl shadow-lg" />
          <div className="space-y-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">⚙ Web Development</h3>
              <p className="italic text-gray-700">Modern websites and apps built with the latest technologies.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🤖 AI & Automation</h3>
              <p className="italic text-gray-700">Smart solutions powered by Artificial Intelligence.</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          <div className="space-y-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">☁ Cloud Services</h3>
              <p className="italic text-gray-700">Scalable and secure cloud solutions for businesses.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🔐 Cybersecurity</h3>
              <p className="italic text-gray-700">Protecting your data with top-notch security practices.</p>
            </div>
          </div>
          {/* Pic 2 */}
          <Image src="/tech2.jpg" alt="Technology 2" width={600} height={400} className="rounded-2xl shadow-lg" />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-indigo-600 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Have a project in mind or want to learn more about our services?  
          Fill the form below and let’s connect.
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-indigo-600 text-white w-full py-3 rounded-full hover:bg-indigo-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 py-6 text-center text-white">
        <p className="italic">© 2025 TechZone. Innovating The Future 💻</p>
      </footer>
    </main>
  );
}