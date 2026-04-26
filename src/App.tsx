/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Sprout, 
  Handshake, 
  Users, 
  BookOpen, 
  Scale, 
  Award, 
  ChevronRight, 
  Thermometer, 
  Droplets, 
  Microscope, 
  CheckCircle, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Youtube, 
  Lock, 
  Settings, 
  X,
  Menu,
  UserPlus,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { db, auth } from './firebase';
import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  query, 
  orderBy,
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';

// --- Components ---

const Navbar = ({ onUpgrade, onAdminLogin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Program', href: '#program' },
    { name: 'GreenHouse', href: '#greenhouse' },
    { name: 'Produk', href: '#produk' },
    { name: 'Marketing', href: '#marketing' },
    { name: 'Legalitas', href: '#legalitas' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-md' : 'bg-white border-gray-200'} border-b`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative">
              <Sprout className="w-9 h-9 text-primary" />
              <Handshake className="w-5 h-5 text-secondary absolute -bottom-1 -right-2 bg-white rounded-full p-0.5" />
            </div>
            <div>
              <span className="block font-extrabold text-2xl text-primary tracking-tight leading-none">APPDASI</span>
              <span className="block text-[10px] font-bold text-secondary tracking-widest uppercase mt-1">Indonesia</span>
            </div>
          </div>

          <div className="hidden lg:flex space-x-6 xl:space-x-8 items-center text-sm xl:text-base">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-gray-600 hover:text-primary font-medium transition-colors">
                {link.name}
              </a>
            ))}
            <button onClick={onAdminLogin} className="text-gray-600 hover:text-primary transition-colors cursor-pointer">
              <Lock className="w-5 h-5" />
            </button>
            <button onClick={onUpgrade} className="bg-primary hover:bg-emerald-800 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer">
              <UserPlus className="w-4 h-4" /> <span>Upgrade</span>
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-primary">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-gray-700 font-medium hover:bg-green-50 hover:text-primary rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => { setIsOpen(false); onAdminLogin(); }}
                className="flex items-center gap-2 px-3 py-3 text-gray-700 font-medium hover:bg-green-50 hover:text-primary rounded-lg text-left w-full"
              >
                <Lock className="w-4 h-4" /> Login Admin
              </button>
              <button 
                onClick={() => { setIsOpen(false); onUpgrade(); }}
                className="mt-4 text-center bg-primary text-white px-3 py-4 rounded-xl font-medium shadow-md w-full"
              >
                Upgrade Anggota
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ sliderImages, onUpgrade }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <section id="beranda" className="pt-32 pb-20 lg:pt-44 lg:pb-32 hero-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 z-10 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-primary font-semibold text-sm mb-6 border border-emerald-200 shadow-sm"
            >
              <Users className="w-4 h-4 text-accent" /> Asosiasi Resmi Tingkat Nasional
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6"
            >
              Sinergi Majukan <br className="hidden lg:block"/>
              <span className="text-primary">Industri Stevia</span> <br className="hidden lg:block"/>
              di Nusantara
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              APPDASI hadir sebagai wadah kolaborasi, edukasi, dan advokasi bagi seluruh pemangku kepentingan—menjembatani kesejahteraan petani dan kesuksesan pengusaha stevia di Indonesia.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button 
                onClick={onUpgrade} 
                className="bg-primary hover:bg-emerald-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                Upgrade Anggota
              </button>
              <a href="#tentang" className="bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-200 hover:border-gray-300 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-sm">
                Pelajari Profil
              </a>
            </motion.div>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <span className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Akses via Aplikasi:</span>
              <div className="flex gap-3">
                <button onClick={onUpgrade} className="bg-gray-900 text-white px-4 py-2 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors cursor-pointer">
                  <LayoutGrid className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-[10px] leading-none opacity-70 uppercase">Get it on</p>
                    <p className="text-sm font-bold leading-none mt-1">Google Play</p>
                  </div>
                </button>
                <button onClick={onUpgrade} className="bg-gray-900 text-white px-4 py-2 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors cursor-pointer">
                  <LayoutGrid className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-[10px] leading-none opacity-70 uppercase">Download on the</p>
                    <p className="text-sm font-bold leading-none mt-1">App Store</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-accent/20 rounded-[3rem] blur-3xl transform scale-105 rotate-3"></div>
            <div className="relative z-10 rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white aspect-[4/3] bg-gray-100">
              <div 
                className="flex transition-transform duration-700 ease-in-out h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {sliderImages.map((img, i) => (
                  <img key={i} src={img} alt={`Slide ${i + 1}`} className="min-w-full h-full object-cover flex-shrink-0" />
                ))}
              </div>
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                {sliderImages.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentSlide(i)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${currentSlide === i ? 'bg-white w-6' : 'bg-white/50 w-2.5'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => (
  <section className="py-12 bg-primary">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { label: 'Petani Binaan', val: '500+' },
          { label: 'Mitra Pengusaha', val: '50+' },
          { label: 'Hektar Lahan', val: '1.2K' },
          { label: 'Provinsi Terjangkau', val: '12' },
        ].map((item, idx) => (
          <div key={idx} className="md:border-r border-emerald-700 last:border-0 px-4">
            <p className="text-4xl font-bold text-white mb-2">{item.val}</p>
            <p className="text-emerald-200 text-sm md:text-base">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ChairmanGreeting = ({ photo }) => (
  <section className="py-24 bg-white border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="md:w-1/2 relative">
          <div className="absolute inset-0 bg-secondary/10 rounded-[2rem] blur-xl transform scale-105 -rotate-2"></div>
          <motion.img 
            key={photo}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            src={photo} 
            alt="Ketua Umum" 
            className="relative z-10 rounded-[2rem] shadow-xl w-full border-4 border-white aspect-[4/5] object-cover" 
          />
        </div>
        <div className="md:w-1/2 lg:pl-8">
          <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Pesan Kepemimpinan</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">Bersama Mewujudkan Kemandirian Pemanis Sehat Nasional</h3>
          <blockquote className="text-gray-600 text-lg md:text-xl italic border-l-4 border-primary pl-5 mb-8 leading-relaxed">
            "APPDASI bukan sekadar organisasi, melainkan sebuah keluarga besar yang memperjuangkan kesejahteraan petani di hulu dan kemajuan pengusaha di hilir. Mari bersinergi menjadikan Indonesia pemain utama industri stevia dunia."
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-1 bg-secondary rounded-full"></div>
            <div>
              <p className="font-extrabold text-gray-900 text-lg">Ahmad Sabar</p>
              <p className="text-sm text-gray-500 font-medium">Ketua Umum APPDASI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const About = () => {
  const pillars = [
    { title: 'Edukasi Petani', desc: 'Memberikan penyuluhan praktik pertanian yang baik (GAP) untuk hasil optimal.', icon: BookOpen },
    { title: 'Kemitraan Usaha', desc: 'Menjembatani akses pasar antara kelompok tani dan pengusaha pabrik.', icon: Handshake },
    { title: 'Advokasi Kebijakan', desc: 'Menjadi mitra strategis pemerintah dalam merumuskan regulasi industri stevia.', icon: Scale },
    { title: 'Standarisasi Mutu', desc: 'Membantu sertifikasi mutu untuk meningkatkan daya saing global.', icon: Award },
  ];

  return (
    <section id="tentang" className="py-24 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Mengapa APPDASI Ada?</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Membangun Ekosistem Stevia yang Kuat & Berkelanjutan</h3>
          <p className="text-gray-600 text-lg">Daun Stevia memiliki potensi luar biasa sebagai pemanis alami masa depan. Kami hadir untuk memastikan Indonesia menjadi salah satu produsen stevia berkualitas terbaik dunia.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <p.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{p.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Program = () => {
  const programs = [
    { 
      title: 'Bimbingan Teknis Budidaya', 
      desc: 'Pelatihan intensif dari hulu ke hilir mengenai teknik budidaya modern.', 
      tag: 'Pendidikan', 
      img: 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=800&q=80',
      color: 'bg-green-100 text-primary'
    },
    { 
      title: 'Distribusi Bibit Unggul', 
      desc: 'Penyaluran bibit stevia varietas unggul tersertifikasi ke petani.', 
      tag: 'Bantuan Tani', 
      img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      color: 'bg-amber-100 text-secondary'
    },
    { 
      title: 'Hilirisasi & Ekstraksi Pabrik', 
      desc: 'Pengembangan fasilitas mesin ekstraksi modern untuk pengolahan serbuk murni.', 
      tag: 'Teknologi', 
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      color: 'bg-blue-100 text-blue-700'
    },
  ];

  return (
    <section id="program" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Fokus Utama</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">Program Kerja APPDASI</h3>
          </div>
          <button className="text-primary font-semibold flex items-center gap-2 hover:translate-x-1 transition-all cursor-pointer">
            Lihat Semua Program <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <div key={i} className="bg-light rounded-[2rem] overflow-hidden shadow-lg border border-gray-200">
              <div className="h-56 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
              </div>
              <div className="p-8">
                <div className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-4 ${p.color}`}>{p.tag}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{p.title}</h4>
                <p className="text-gray-600 text-sm mb-6">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Greenhouse = () => (
  <section id="greenhouse" className="py-24 bg-light border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 relative">
          <div className="absolute inset-0 bg-accent/20 rounded-[3rem] blur-2xl transform scale-105 -rotate-3"></div>
          <img src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80" alt="Greenhouse" className="relative z-10 rounded-[2rem] shadow-xl object-cover h-[450px] w-full border-4 border-white" />
          <div className="absolute -bottom-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-primary">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-gray-900">100k+ Bibit</p>
              <p className="text-xs text-gray-500 font-medium">Kapasitas Produksi</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 lg:pl-10 mt-10 lg:mt-0">
          <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Pusat Pembibitan Cerdas</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">GreenHouse R&D APPDASI</h3>
          <ul className="space-y-6">
            {[
              { title: 'Kontrol Iklim Presisi', desc: 'Suhu dan cahaya diatur IoT untuk hasil bibit optimal.', icon: Thermometer },
              { title: 'Sistem Fertigasi Tetes', desc: 'Nutrisi diberikan langsung ke akar secara terjadwal.', icon: Droplets },
              { title: 'Kultur Jaringan Modern', desc: 'Menjamin kemurnian genetik stevia bebas penyakit.', icon: Microscope },
            ].map((f, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-emerald-100 flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
                  <f.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{f.title}</h4>
                  <p className="text-gray-600 text-sm">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Products = ({ products }) => {
  return (
    <section id="produk" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Hilirisasi Pertanian</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Pemanis Alami 0 Kalori</h3>
          <p className="text-gray-600 text-lg">Dari daun stevia segar berkualitas, kami mengembangkan berbagai varian produk turunan yang sehat dan alami.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <div key={i} className="bg-light rounded-[2rem] overflow-hidden border border-gray-200 group shadow-sm hover:shadow-xl transition-all">
              <div className="h-48 overflow-hidden relative">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary">{p.tag}</div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2">{p.name}</h4>
                <p className="text-gray-600 text-sm">{p.description || 'Olahan stevia pilihan dengan kemurnian tinggi tanpa rasa pahit.'}</p>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-400 italic">
              Kembali segera! Kami sedang menyiapkan produk-produk pilihan untuk Anda.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Marketing = () => (
  <section id="marketing" className="py-24 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Strategi & Keuntungan</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Marketing Plan APPDASI</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-200 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-secondary mb-6 shadow-sm">
              <Instagram className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-4">Program Affiliator & Reward</h4>
            <ul className="space-y-3 text-gray-700 text-sm">
              <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span><strong className="text-primary">10% Komisi</strong> Upgrade Anggota baru.</span></li>
              <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span><strong className="text-primary">10% Komisi</strong> Paket Distributor.</span></li>
              <li className="flex items-center gap-2"><Star className="w-5 h-5 text-secondary" /> <span>Beragam <strong className="text-secondary">Reward Menarik</strong> lainnya.</span></li>
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-light p-6 rounded-2xl border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-2">Bagi Hasil Transparan</h4>
            <p className="text-sm text-gray-600">Sistem Fair Trade antara petani plasma dan perusahaan inti.</p>
          </div>
          <div className="bg-light p-6 rounded-2xl border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-2">Distribusi Nasional</h4>
            <p className="text-sm text-gray-600">Jaringan rantai pasok ke industri F&B skala besar di Indonesia.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Legality = () => (
  <section id="legalitas" className="py-24 bg-light border-y border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-secondary font-bold tracking-widest uppercase mb-3 text-sm">Landasan Hukum</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Legalitas & Izin Organisasi</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { t: 'Akta Pendirian', v: 'No. 12 Tanggal 05 Jan 2026', i: BookOpen },
          { t: 'SK Kemenkumham', v: 'AHU-0012345.AH.01.07.2026', i: Scale },
          { t: 'NPWP Perkumpulan', v: '99.888.777.6-555.000', i: Award },
          { t: 'NIB Asosiasi', v: '1234567890123', i: Users },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 text-center hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-primary mx-auto mb-4">
              <item.i className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-900 mb-1">{item.t}</h4>
            <p className="text-xs text-gray-500">{item.v}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="kontak" className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-8 border-secondary">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white p-1 rounded-lg">
              <Sprout className="w-6 h-6 text-primary" />
            </div>
            <span className="font-extrabold text-2xl text-white">APPDASI</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">Asosiasi Petani & Pengusaha Daun Stevia Indonesia. Mewujudkan swasembada pemanis alami Nusantara.</p>
          <div className="flex space-x-4">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg mb-6">Informasi</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#tentang" className="hover:text-secondary transition-colors">Profil Asosiasi</a></li>
            <li><a href="#program" className="hover:text-secondary transition-colors">Program & Kegiatan</a></li>
            <li><a href="#produk" className="hover:text-secondary transition-colors">Produk Stevia</a></li>
            <li><a href="#marketing" className="hover:text-secondary transition-colors">Marketing Plan</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg mb-6">Sekretariat</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-secondary" /> <span>Ruko Darul Azhar, Sultan Adam No. 45, Kalsel</span></li>
            <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-secondary" /> <span>0811-4000-1898</span></li>
            <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-secondary" /> <span>info@appdasi.or.id</span></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg mb-6">Buletin</h4>
          <form className="flex flex-col gap-2">
            <input type="email" placeholder="Email Anda" className="bg-gray-800 border-none px-4 py-3 rounded-lg text-sm text-white focus:ring-1 focus:ring-secondary" />
            <button className="bg-primary py-3 rounded-lg text-sm font-bold cursor-pointer">Daftar</button>
          </form>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 mt-8 text-center md:text-left">
        <p className="text-gray-500 text-sm">&copy; 2026 APPDASI. Hak Cipta Dilindungi Undang-Undang.</p>
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

export default function App() {
  const [activeModal, setActiveModal] = useState(null); // 'upgrade', 'login', 'admin'
  const [adminTab, setAdminTab] = useState('slider'); // 'slider', 'chairman'
  const [sliderImages, setSliderImages] = useState([
    'https://ais-pre-ifdr46tzepn7knumfolw2k-218531812127.asia-southeast1.run.app/slider-main.jpg',
  ]);
  const [chairmanPhoto, setChairmanPhoto] = useState('https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');
  const [products, setProducts] = useState([
    { id: '1', name: 'Daun Kering (Teh)', tag: 'Raw Material', img: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80', description: 'Daun stevia kering pilihan untuk seduhan teh alami sehat.' },
    { id: '2', name: 'Ekstrak Serbuk', tag: 'Best Seller', img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80', description: 'Ekstrak murni dengan tingkat kemanisan 300x gula pasir.' },
    { id: '3', name: 'Liquid Drops', tag: 'Praktis', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80', description: 'Pemanis cair nol kalori yang mudah dibawa kemana saja.' },
    { id: '4', name: 'Stevia Fermentasi', tag: 'Inovasi', img: 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&w=800&q=80', description: 'Inovasi produk fermentasi untuk cita rasa unik dan sehat.' },
  ]);
  const [pendingProductImg, setPendingProductImg] = useState<string | null>(null);

  const [isSaving, setIsSaving] = useState(false);

  // --- Firebase Sync ---

  const handleFirestoreError = (error: any, operation: string, path: string | null) => {
    const errInfo = {
      error: error?.message || String(error),
      operationType: operation,
      path,
      authInfo: {
        userId: auth.currentUser?.uid,
        email: auth.currentUser?.email,
      }
    };
    console.error('Firestore Error:', JSON.stringify(errInfo));
    return errInfo;
  };

  useEffect(() => {
    const initFirebase = async () => {
      try {
        await signInAnonymously(auth);
      } catch (error) {
        handleFirestoreError(error, 'auth', 'anonymous');
      }
    };
    initFirebase();

    const unsubConfig = onSnapshot(doc(db, 'settings', 'config'), (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (data.sliderImages) setSliderImages(data.sliderImages);
        if (data.chairmanPhoto) setChairmanPhoto(data.chairmanPhoto);
      }
    }, (error) => handleFirestoreError(error, 'get', 'settings/config'));

    const q = query(collection(db, 'products'), orderBy('order', 'asc'));
    const unsubProducts = onSnapshot(q, (snap) => {
      const prods = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(prods as any);
    }, (error) => handleFirestoreError(error, 'list', 'products'));

    return () => {
      unsubConfig();
      unsubProducts();
    };
  }, []);

  const updateRemoteConfig = async (newSlider?: string[], newChairman?: string) => {
    setIsSaving(true);
    try {
      const configDoc = doc(db, 'settings', 'config');
      await setDoc(configDoc, {
        sliderImages: newSlider || sliderImages,
        chairmanPhoto: newChairman || chairmanPhoto,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, 'write', 'settings/config');
      alert('Gagal menyimpan konfigurasi. Periksa koneksi internet Anda.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    const user = e.target.username.value;
    const pass = e.target.password.value;
    if (user === 'admin' && pass === '123') {
      setActiveModal('admin');
      setAdminTab('slider');
    } else {
      alert('Username atau password salah!');
    }
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();
    const url = e.target.imageUrl.value;
    if (url) {
      const newImages = [...sliderImages, url];
      setSliderImages(newImages);
      await updateRemoteConfig(newImages);
      setActiveModal(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDeleteSlide = async (index) => {
    const newImages = sliderImages.filter((_, i) => i !== index);
    setSliderImages(newImages);
    await updateRemoteConfig(newImages);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const formData = new FormData(e.currentTarget);
    const imgUrlField = formData.get('imgUrl') as string;
    const finalImg = imgUrlField || pendingProductImg;

    const newProductData = {
      name: formData.get('name') as string,
      tag: formData.get('tag') as string,
      description: formData.get('description') as string,
      img: finalImg,
      order: products.length,
      createdAt: serverTimestamp()
    };
    
    if (newProductData.name && newProductData.img) {
      try {
        await addDoc(collection(db, 'products'), newProductData);
        setPendingProductImg(null);
        setActiveModal(null);
        setTimeout(() => {
          document.getElementById('produk')?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } catch (error) {
        handleFirestoreError(error, 'create', 'products');
        alert('Gagal menambah produk. Pastikan ukuran gambar tidak terlalu besar.');
      } finally {
        setIsSaving(false);
      }
    } else {
      alert('Mohon isi nama produk dan unggah/masukkan URL gambar.');
      setIsSaving(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const handleUpdateChairman = async (newPhoto: string) => {
    setChairmanPhoto(newPhoto);
    await updateRemoteConfig(undefined, newPhoto);
    setActiveModal(null);
    const chairmanSection = document.getElementById('marketing');
    if (chairmanSection) chairmanSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Navbar onUpgrade={() => setActiveModal('upgrade')} onAdminLogin={() => setActiveModal('login')} />
      <Hero sliderImages={sliderImages} onUpgrade={() => setActiveModal('upgrade')} />
      <Stats />
      <ChairmanGreeting photo={chairmanPhoto} />
      <About />
      <Program />
      <Greenhouse />
      <Products products={products} />
      <Marketing />
      <Legality />
      <Footer />

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full relative z-10 shadow-2xl"
            >
              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              {activeModal === 'upgrade' && (
                <div className="text-center pt-4">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <UserPlus className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Pemberitahuan</h3>
                  <p className="text-gray-600 mb-8 text-sm">Silakan download Aplikasi <strong>APPDASI</strong> di Play Store untuk melanjutkan pendaftaran resmi.</p>
                  <button onClick={() => setActiveModal(null)} className="w-full bg-primary py-3.5 rounded-xl text-white font-bold cursor-pointer">Mengerti</button>
                </div>
              )}

              {activeModal === 'login' && (
                <div>
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Lock className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Login Admin</h3>
                  </div>
                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <input name="username" type="text" placeholder="Username" required className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary" />
                    <input name="password" type="password" placeholder="Password" required className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary" />
                    <button type="submit" className="w-full bg-blue-600 py-3.5 rounded-xl text-white font-bold cursor-pointer">Masuk</button>
                  </form>
                </div>
              )}

              {activeModal === 'admin' && (
                <div className="max-h-[85vh] overflow-y-auto pr-2">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Settings className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Dashboard Admin</h3>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-gray-100 mb-6 sticky top-0 bg-white z-10 transition-colors">
                    <button 
                      onClick={() => setAdminTab('slider')}
                      className={`flex-1 py-3 text-sm font-bold transition-all border-b-2 ${adminTab === 'slider' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                      Slider Utama
                    </button>
                    <button 
                      onClick={() => setAdminTab('chairman')}
                      className={`flex-1 py-3 text-sm font-bold transition-all border-b-2 ${adminTab === 'chairman' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                      Profil Ketua
                    </button>
                    <button 
                      onClick={() => setAdminTab('products')}
                      className={`flex-1 py-3 text-sm font-bold transition-all border-b-2 ${adminTab === 'products' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                      Produk
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    {adminTab === 'slider' && (
                      <div className="space-y-6 animate-in fade-in duration-300">
                        {/* Current Slides List */}
                        <div className="space-y-3">
                          <label className="block text-sm font-semibold text-gray-700">Daftar Slider Aktif</label>
                          <div className="space-y-2">
                            {sliderImages.map((img, idx) => (
                              <div key={idx} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl border border-gray-100">
                                <img src={img} alt="" className="w-12 h-12 object-cover rounded-md" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-[10px] text-gray-400 truncate">{img}</p>
                                </div>
                                <button 
                                  onClick={() => handleDeleteSlide(idx)}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                  title="Hapus Gambar"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                            {sliderImages.length === 0 && (
                              <p className="text-center py-4 text-xs text-gray-400 italic">Belum ada gambar slider.</p>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-gray-100 pt-6">
                          <label className="block text-sm font-semibold text-gray-700 mb-3">Tambah Slider Baru</label>
                          <div className="space-y-3">
                            <label className="block text-xs font-medium text-gray-500">Upload File</label>
                            <div className="relative group">
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                      const result = event.target?.result as string;
                                      if (result) {
                                        setSliderImages([...sliderImages, result]);
                                        setActiveModal(null);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                      }
                                    };
                                    reader.readAsDataURL(file);
                                  }
                                }}
                                className="w-full px-4 py-8 border-2 border-dashed border-gray-200 rounded-2xl text-center cursor-pointer hover:border-primary hover:bg-emerald-50 transition-all text-sm text-gray-500 file:hidden"
                              />
                              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <LayoutGrid className="w-8 h-8 text-gray-400 group-hover:text-primary mb-2" />
                                <p className="font-medium text-gray-600">Klik untuk upload slider</p>
                              </div>
                            </div>
                          </div>

                          <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-200"></span></div>
                            <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-white px-2 text-gray-400">Atau</span></div>
                          </div>

                          <form onSubmit={handleAddSlide} className="space-y-3">
                            <input 
                              name="imageUrl" 
                              type="url" 
                              placeholder="URL Gambar (https://...)" 
                              required 
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary text-sm" 
                            />
                            <button 
                              type="submit" 
                              disabled={isSaving}
                              className={`w-full py-3.5 rounded-xl text-white font-bold cursor-pointer transition-all shadow-md flex items-center justify-center gap-2 ${isSaving ? 'bg-gray-400' : 'bg-primary hover:bg-emerald-800'}`}
                            >
                              {isSaving ? (
                                <>
                                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                  Menyimpan...
                                </>
                              ) : 'Simpan via URL'}
                            </button>
                          </form>
                        </div>
                      </div>
                    )}

                    {adminTab === 'chairman' && (
                      <div className="space-y-6 animate-in fade-in duration-300">
                        <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100">
                          <label className="block text-sm font-bold text-gray-900 mb-4 text-center underline decoration-primary/30 underline-offset-4">Photo Ketua Umum Saat Ini</label>
                          <div className="flex justify-center mb-6">
                            <div className="relative">
                              <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full scale-110"></div>
                              <img src={chairmanPhoto} alt="Profil Ketua" className="relative w-40 h-48 object-cover rounded-3xl border-4 border-white shadow-xl" />
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm">
                              <label className="block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wider">Ganti Photo (Upload)</label>
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                      const result = event.target?.result as string;
                                      if (result) {
                                        handleUpdateChairman(result);
                                      }
                                    };
                                    reader.readAsDataURL(file);
                                  }
                                }}
                                className="w-full px-3 py-2 text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-emerald-100 file:text-primary hover:file:bg-emerald-200 cursor-pointer"
                              />
                            </div>

                            <div className="relative">
                              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-200"></span></div>
                              <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-emerald-50 px-2 text-gray-400">Atau</span></div>
                            </div>

                            <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm">
                              <label className="block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wider">Ganti via URL</label>
                              <div className="flex gap-2">
                                <input 
                                  id="chairmanUrl"
                                  type="url" 
                                  placeholder="https://..."
                                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-gray-100 outline-none focus:ring-1 focus:ring-primary"
                                />
                                <button 
                                  disabled={isSaving}
                                  onClick={() => {
                                    const input = document.getElementById('chairmanUrl') as HTMLInputElement;
                                    if (input?.value) {
                                      handleUpdateChairman(input.value);
                                    }
                                  }}
                                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer shadow-sm transition-all flex items-center justify-center gap-2 ${isSaving ? 'bg-gray-400 text-white' : 'bg-primary text-white hover:bg-emerald-800'}`}
                                >
                                  {isSaving ? '...' : 'Update'}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-400 text-center italic">Foto ini akan ditampilkan pada bagian "Pesan Kepemimpinan".</p>
                      </div>
                    )}

                    {adminTab === 'products' && (
                      <div className="space-y-6 animate-in fade-in duration-300 pb-10">
                        {/* Current Products List */}
                        <div className="space-y-3">
                          <label className="block text-sm font-bold text-gray-700">Daftar Produk Aktif</label>
                          <div className="grid grid-cols-1 gap-3">
                            {products.map((p, idx) => (
                              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 group">
                                <img src={p.img} alt={p.name} className="w-16 h-16 object-cover rounded-xl border border-white shadow-sm" />
                                <div className="flex-1 min-w-0">
                                  <p className="font-bold text-gray-900 text-sm truncate">{p.name}</p>
                                  <p className="text-[10px] text-primary font-bold uppercase">{p.tag}</p>
                                </div>
                                <button 
                                  onClick={() => handleDeleteProduct(p.id)}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                >
                                  <X className="w-5 h-5" />
                                </button>
                              </div>
                            ))}
                            {products.length === 0 && (
                              <p className="text-center py-8 text-xs text-gray-400 italic">Belum ada produk yang ditambahkan.</p>
                            )}
                          </div>
                        </div>

                        {/* Add New Product Form */}
                        <div className="border-t border-gray-100 pt-6">
                          <label className="block text-sm font-bold text-gray-700 mb-4">Tambah Produk Baru</label>
                          <form 
                            onSubmit={handleAddProduct} 
                            className="space-y-4"
                            onInput={(e) => {
                              const target = e.target as HTMLInputElement;
                              if (target.name === 'imgUrl' && target.value) {
                                setPendingProductImg(null);
                                const fileInput = (e.currentTarget.querySelector('input[type="file"]') as HTMLInputElement);
                                if (fileInput) fileInput.value = '';
                              }
                            }}
                          >
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Nama Produk</label>
                                <input name="name" type="text" placeholder="Contoh: Liquid Drops" required className="w-full px-4 py-2.5 rounded-xl border border-gray-100 text-sm outline-none focus:ring-1 focus:ring-primary" />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Label (Tag)</label>
                                <input name="tag" type="text" placeholder="Contoh: Best Seller" required className="w-full px-4 py-2.5 rounded-xl border border-gray-100 text-sm outline-none focus:ring-1 focus:ring-primary" />
                              </div>
                            </div>
                            
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Deskripsi Singkat</label>
                              <textarea name="description" placeholder="Jelaskan keunggulan produk..." rows={2} className="w-full px-4 py-2.5 rounded-xl border border-gray-100 text-sm outline-none focus:ring-1 focus:ring-primary resize-none"></textarea>
                            </div>

                            <div className="space-y-3">
                              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Gambar Produk</label>
                              <div className="grid grid-cols-1 gap-2">
                                {pendingProductImg && (
                                  <div className="relative w-20 h-20 mb-2">
                                    <img src={pendingProductImg} alt="Preview" className="w-full h-full object-cover rounded-xl border border-emerald-100 shadow-sm" />
                                    <button 
                                      type="button"
                                      onClick={() => setPendingProductImg(null)}
                                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 cursor-pointer"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                )}
                                <input 
                                  type="file" 
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const reader = new FileReader();
                                      reader.onload = (event) => {
                                        const result = event.target?.result as string;
                                        if (result) {
                                          setPendingProductImg(result);
                                          const urlInput = (e.currentTarget.closest('form') as HTMLFormElement).querySelector('input[name="imgUrl"]') as HTMLInputElement;
                                          if (urlInput) urlInput.value = '';
                                        }
                                      };
                                      reader.readAsDataURL(file);
                                    }
                                  }}
                                  className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-primary hover:file:bg-emerald-100 cursor-pointer"
                                />
                                <div className="relative">
                                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-100"></span></div>
                                  <div className="relative flex justify-center text-[8px] uppercase"><span className="bg-white px-2 text-gray-300">Atau gunakan URL</span></div>
                                </div>
                                <input name="imgUrl" type="url" placeholder="https://..." className="w-full px-4 py-2.5 rounded-xl border border-gray-100 text-sm outline-none focus:ring-1 focus:ring-primary" />
                              </div>
                            </div>

                            <button 
                              type="submit" 
                              disabled={isSaving}
                              className={`w-full py-3 rounded-xl text-white font-bold cursor-pointer transition-all shadow-lg mt-2 flex items-center justify-center gap-2 ${isSaving ? 'bg-gray-400' : 'bg-primary hover:bg-emerald-800'}`}
                            >
                              {isSaving ? (
                                <>
                                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                  Menyimpan...
                                </>
                              ) : 'Tambah Produk'}
                            </button>
                          </form>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
