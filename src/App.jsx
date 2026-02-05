import React, { useState } from 'react';
import { 
  User, MapPin, Users, GraduationCap, 
  ChevronRight, ChevronLeft, Save, CheckCircle, 
  AlertCircle, Phone, Mail, Hash, Calendar, Briefcase,
  FileText, Heart 
} from 'lucide-react';

// --- KOMPONEN INPUT DIPINDAHKAN KE LUAR (FIX CURSOR ISSUE) ---

const InputField = ({ 
  label, name, type = "text", placeholder, 
  required = true, width = "full", isNumber = false, icon: Icon,
  value, onChange 
}) => {
  
  const handleNumberInput = (e) => {
    const val = e.target.value;
    if (val === '' || /^[0-9\b]+$/.test(val)) {
      onChange(e);
    }
  };

  return (
    <div className={`w-full ${width === 'half' ? 'md:col-span-1' : 'md:col-span-2'}`}>
      <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative group">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
            <Icon size={18} />
          </div>
        )}
        <input
          type={isNumber ? "text" : type}
          inputMode={isNumber ? "numeric" : undefined}
          name={name}
          value={value} 
          onChange={isNumber ? handleNumberInput : onChange} 
          placeholder={placeholder}
          required={required}
          className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 
            focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm hover:border-indigo-300`}
        />
      </div>
    </div>
  );
};

const SelectField = ({ label, name, options, width = "full", required = true, value, onChange }) => (
  <div className={`w-full ${width === 'half' ? 'md:col-span-1' : 'md:col-span-2'}`}>
    <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none appearance-none transition-all shadow-sm cursor-pointer hover:border-indigo-300"
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
      </div>
    </div>
  </div>
);

const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className="mb-8 pb-4 border-b border-slate-100">
    <div className="flex items-center gap-3 text-indigo-700 mb-2">
      <div className="p-2 bg-indigo-50 rounded-lg">
        <Icon size={24} />
      </div>
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
    </div>
    <p className="text-slate-500 text-sm ml-1">{subtitle}</p>
  </div>
);

// --- KOMPONEN UTAMA ---

export default function App() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [hasWali, setHasWali] = useState(false);

  // Initial State
  const [formData, setFormData] = useState({
    // 1. Data Pribadi
    namaLengkap: '', nisn: '', tempatLahir: '', tanggalLahir: '', nik: '', agama: 'Islam', // Tambah Agama
    
    // 2. Alamat & Kontak
    alamat: '', rt: '', rw: '', dusun: '', kelurahan: '', kecamatan: '', kodePos: '',
    tempatTinggal: 'Orang Tua', transportasi: 'Sepeda Motor', teleponRumah: '', hp: '', email: '',
    
    // 3. Data Ayah
    ayahNama: '', ayahTahunLahir: '', ayahPendidikan: 'SMA/Sederajat', ayahPekerjaan: 'Karyawan Swasta', ayahPenghasilan: '2jt - 5jt', ayahNik: '',
    
    // 4. Data Ibu
    ibuNama: '', ibuTahunLahir: '', ibuPendidikan: 'SMA/Sederajat', ibuPekerjaan: 'Ibu Rumah Tangga', ibuPenghasilan: 'Tidak Berpenghasilan', ibuNik: '',
    
    // 5. Data Wali
    waliNama: '', waliTahunLahir: '', waliPendidikan: '', waliPekerjaan: '', waliPenghasilan: '', waliNik: '',
    
    // 6. Data Tambahan
    noIjazah: '', noAkta: '', kebutuhanKhusus: 'Tidak Ada',
    sekolahAsal: '', alamatSekolahAsal: '',
    hobby: '', citaCita: '',
    anakKe: '', noKK: '', jmlSaudara: '',
    
    // 7. Data Fisik
    beratBadan: '', tinggiBadan: '', lingkarKepala: '',
    jarakSekolah: '', waktuTempuh: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(prev => prev + 1);
  };
  
  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // --- URL TELAH DIPERBARUI DI SINI ---
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzqCQu2-5eDujWDXmcIVLab-V3Fokz8lloGwPcMVpIvafStt0PHkdIi72P7BQyhK9jg/exec"; 

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuccess(true);
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menghubungi server. Pastikan koneksi internet lancar.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- OPSI-OPSI DROPDOWN ---
  const optsPendidikan = ['Tidak Sekolah', 'SD/Sederajat', 'SMP/Sederajat', 'SMA/Sederajat', 'D1', 'D2', 'D3', 'D4/S1', 'S2', 'S3'];
  const optsPekerjaan = ['Tidak Bekerja', 'Nelayan', 'Petani', 'Peternak', 'PNS/TNI/Polri', 'Karyawan Swasta', 'Pedagang/Wiraswasta', 'Wiraswasta', 'Buruh', 'Pensiunan', 'Tenaga Kerja Indonesia (TKI)', 'Lainnya'];
  const optsPenghasilan = ['Kurang dari 500.000', '500.000 - 1 Juta', '1 Juta - 2 Juta', '2 Juta - 5 Juta', '5 Juta - 20 Juta', 'Lebih dari 20 Juta', 'Tidak Berpenghasilan'];
  const optsTransport = ['Jalan Kaki', 'Sepeda', 'Sepeda Motor', 'Mobil Pribadi', 'Antar Jemput Sekolah', 'Angkutan Umum', 'Ojek', 'Perahu/Sampan', 'Lainnya'];
  const optsTinggal = ['Bersama Orang Tua', 'Wali', 'Kos', 'Asrama', 'Panti Asuhan', 'Pesantren', 'Lainnya'];
  const optsAgama = ['Islam', 'Kristen Protestan', 'Kristen Katolik', 'Hindu', 'Buddha', 'Konghucu', 'Lainnya'];

  // Style global untuk memaksa full width di semua kondisi
  const GlobalStyle = () => (
    <style dangerouslySetInnerHTML={{__html: `
      html, body, #root {
        width: 100%;
        min-height: 100vh;
        margin: 0;
        padding: 0;
        background-color: #F3F4F6;
      }
      #root {
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        display: block !important;
      }
    `}} />
  );

  if (showSuccess) {
    return (
      <>
        <GlobalStyle />
        <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 max-w-md w-full text-center border border-slate-100">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <CheckCircle size={48} className="text-green-500" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">Terima Kasih!</h2>
            <p className="text-slate-500 mb-8 leading-relaxed text-sm md:text-base">Data Anda telah berhasil kami simpan. Silakan hubungi tata usaha jika ada perubahan data.</p>
            <button onClick={() => window.location.reload()} className="w-full bg-indigo-600 text-white font-semibold py-3.5 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              Isi Formulir Baru
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <GlobalStyle />

      <div className="min-h-screen w-full bg-[#F3F4F6] py-6 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">
        <div className="max-w-5xl mx-auto">
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-6 mb-6 sticky top-4 z-20">
            <div className="flex justify-between items-end mb-3">
              <div>
                <h1 className="text-lg md:text-2xl font-bold text-indigo-900">Formulir Siswa</h1>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Langkah {step} dari 5</p>
              </div>
              <span className="text-xl md:text-2xl font-bold text-indigo-100">{step}<span className="text-base md:text-lg text-slate-200">/5</span></span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-indigo-600 h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(79,70,229,0.4)]" 
                style={{ width: `${(step / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-4 sm:p-8 md:p-10">
              <form onSubmit={handleSubmit}>
                
                {/* STEP 1: PRIBADI */}
                {step === 1 && (
                  <div className="animate-fadeIn">
                    <SectionTitle icon={User} title="Identitas Diri" subtitle="Mohon isi data sesuai dengan Akta Kelahiran dan Kartu Keluarga." />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5">
                      <InputField label="Nama Lengkap" name="namaLengkap" value={formData.namaLengkap} onChange={handleChange} placeholder="Contoh: Budi Santoso" icon={User} />
                      
                      <InputField label="NISN" name="nisn" value={formData.nisn} onChange={handleChange} placeholder="10 digit angka" width="half" isNumber={true} icon={Hash} />
                      <InputField label="NIK Siswa" name="nik" value={formData.nik} onChange={handleChange} placeholder="16 digit sesuai KK" width="half" isNumber={true} icon={Hash} />
                      
                      <InputField label="Tempat Lahir" name="tempatLahir" value={formData.tempatLahir} onChange={handleChange} placeholder="Kota/Kabupaten kelahiran" width="half" icon={MapPin} />
                      <InputField label="Tanggal Lahir" name="tanggalLahir" value={formData.tanggalLahir} onChange={handleChange} type="date" width="half" />
                      
                      <SelectField label="Agama" name="agama" value={formData.agama} onChange={handleChange} width="half" options={optsAgama} />
                      <InputField label="No. Reg. Akta Lahir" name="noAkta" value={formData.noAkta} onChange={handleChange} placeholder="Contoh: 1234/KLT/2010" width="half" icon={FileText} />
                      
                      <SelectField label="Berkebutuhan Khusus" name="kebutuhanKhusus" value={formData.kebutuhanKhusus} onChange={handleChange} width="full" 
                        options={['Tidak Ada', 'Netra', 'Rungu', 'Grahita Ringan', 'Grahita Sedang', 'Daksa Ringan', 'Daksa Sedang', 'Laras', 'Wicara', 'Hiperaktif', 'Cerdas Istimewa', 'Bakat Istimewa', 'Kesulitan Belajar', 'Narkoba', 'Indigo', 'Down Syndrome', 'Autis']} />
                    </div>
                  </div>
                )}

                {/* STEP 2: ALAMAT & KONTAK */}
                {step === 2 && (
                  <div className="animate-fadeIn">
                    <SectionTitle icon={MapPin} title="Domisili & Kontak" subtitle="Alamat tempat tinggal siswa saat ini." />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5">
                      <InputField label="Alamat Lengkap" name="alamat" value={formData.alamat} onChange={handleChange} placeholder="Jalan, Gang, atau Blok" icon={MapPin} />
                      
                      <InputField label="RT" name="rt" value={formData.rt} onChange={handleChange} placeholder="001" width="half" isNumber={true} />
                      <InputField label="RW" name="rw" value={formData.rw} onChange={handleChange} placeholder="005" width="half" isNumber={true} />
                      
                      <InputField label="Dusun/Lingkungan" name="dusun" value={formData.dusun} onChange={handleChange} placeholder="Nama Dusun" width="half" />
                      <InputField label="Desa/Kelurahan" name="kelurahan" value={formData.kelurahan} onChange={handleChange} placeholder="Nama Kelurahan" width="half" />
                      <InputField label="Kecamatan" name="kecamatan" value={formData.kecamatan} onChange={handleChange} placeholder="Nama Kecamatan" width="half" />
                      <InputField label="Kode Pos" name="kodePos" value={formData.kodePos} onChange={handleChange} placeholder="Contoh: 41256" width="half" isNumber={true} />
                      
                      <div className="md:col-span-2 w-full h-px bg-slate-100 my-2"></div>

                      <SelectField label="Tempat Tinggal" name="tempatTinggal" value={formData.tempatTinggal} onChange={handleChange} options={optsTinggal} width="half" />
                      <SelectField label="Moda Transportasi" name="transportasi" value={formData.transportasi} onChange={handleChange} options={optsTransport} width="half" />
                      
                      <InputField label="Nomor HP/WA Aktif" name="hp" value={formData.hp} onChange={handleChange} placeholder="0812xxxxxxxx" width="half" isNumber={true} icon={Phone} />
                      <InputField label="Telepon Rumah" name="teleponRumah" value={formData.teleponRumah} onChange={handleChange} placeholder="021xxxxxxx (Opsional)" width="half" isNumber={true} required={false} icon={Phone} />
                      <InputField label="Alamat Email" name="email" value={formData.email} onChange={handleChange} type="email" placeholder="nama@email.com" icon={Mail} required={false} />
                    </div>
                  </div>
                )}

                {/* STEP 3: ORANG TUA */}
                {step === 3 && (
                  <div className="animate-fadeIn">
                    <SectionTitle icon={Users} title="Data Orang Tua" subtitle="Informasi Ayah dan Ibu kandung." />
                    
                    {/* Ayah */}
                    <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-200 relative overflow-hidden group hover:border-blue-300 transition-colors">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500"></div>
                      <h3 className="font-bold text-blue-800 mb-5 flex items-center gap-2 text-lg">
                        <User size={20} className="text-blue-500" /> Data Ayah Kandung
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5">
                        <InputField label="Nama Ayah" name="ayahNama" value={formData.ayahNama} onChange={handleChange} placeholder="Sesuai KTP/KK" width="half" />
                        <InputField label="NIK Ayah" name="ayahNik" value={formData.ayahNik} onChange={handleChange} placeholder="16 digit angka" width="half" isNumber={true} />
                        <InputField label="Tahun Lahir" name="ayahTahunLahir" value={formData.ayahTahunLahir} onChange={handleChange} placeholder="Contoh: 1975" width="half" isNumber={true} />
                        <SelectField label="Pendidikan Terakhir" name="ayahPendidikan" value={formData.ayahPendidikan} onChange={handleChange} width="half" options={optsPendidikan} />
                        <SelectField label="Pekerjaan Utama" name="ayahPekerjaan" value={formData.ayahPekerjaan} onChange={handleChange} width="half" options={optsPekerjaan} />
                        <SelectField label="Rata-rata Penghasilan" name="ayahPenghasilan" value={formData.ayahPenghasilan} onChange={handleChange} width="half" options={optsPenghasilan} />
                      </div>
                    </div>

                    {/* Ibu */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 relative overflow-hidden group hover:border-pink-300 transition-colors">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-pink-500"></div>
                      <h3 className="font-bold text-pink-800 mb-5 flex items-center gap-2 text-lg">
                        <User size={20} className="text-pink-500" /> Data Ibu Kandung
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5">
                        <InputField label="Nama Ibu" name="ibuNama" value={formData.ibuNama} onChange={handleChange} placeholder="Sesuai KTP/KK" width="half" />
                        <InputField label="NIK Ibu" name="ibuNik" value={formData.ibuNik} onChange={handleChange} placeholder="16 digit angka" width="half" isNumber={true} />
                        <InputField label="Tahun Lahir" name="ibuTahunLahir" value={formData.ibuTahunLahir} onChange={handleChange} placeholder="Contoh: 1980" width="half" isNumber={true} />
                        <SelectField label="Pendidikan Terakhir" name="ibuPendidikan" value={formData.ibuPendidikan} onChange={handleChange} width="half" options={optsPendidikan} />
                        <SelectField label="Pekerjaan Utama" name="ibuPekerjaan" value={formData.ibuPekerjaan} onChange={handleChange} width="half" options={optsPekerjaan} />
                        <SelectField label="Rata-rata Penghasilan" name="ibuPenghasilan" value={formData.ibuPenghasilan} onChange={handleChange} width="half" options={optsPenghasilan} />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: WALI (OPTIONAL) */}
                {step === 4 && (
                  <div className="animate-fadeIn">
                    <SectionTitle icon={Briefcase} title="Data Wali" subtitle="Diisi HANYA JIKA siswa tidak tinggal dengan orang tua kandung." />
                    
                    <div className="mb-8 bg-amber-50 p-5 rounded-xl border border-amber-200 flex flex-col md:flex-row md:items-center gap-4">
                      <div className="p-3 bg-amber-100 rounded-full text-amber-600 shrink-0 self-start md:self-center">
                        <AlertCircle size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-amber-900 font-semibold text-lg">Apakah siswa mempunyai Wali?</p>
                        <p className="text-amber-700 text-sm mt-1">Centang kotak di samping jika siswa tinggal bersama Wali.</p>
                      </div>
                      <label className="flex items-center gap-3 cursor-pointer bg-white px-5 py-3 rounded-lg border border-amber-200 shadow-sm hover:border-amber-400 transition-all">
                        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${hasWali ? 'bg-amber-500 border-amber-500' : 'border-slate-300'}`}>
                          {hasWali && <CheckCircle size={16} className="text-white" />}
                        </div>
                        <input 
                          type="checkbox" 
                          checked={hasWali} 
                          onChange={(e) => setHasWali(e.target.checked)}
                          className="hidden" 
                        />
                        <span className="font-semibold text-slate-700">Ya, Ada Wali</span>
                      </label>
                    </div>

                    {hasWali ? (
                      <div className="bg-white p-4 sm:p-6 rounded-2xl border-2 border-dashed border-slate-300 animate-slideDown">
                        <h3 className="font-bold text-slate-700 mb-6 border-b pb-2">Detail Data Wali</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5">
                          <InputField label="Nama Wali" name="waliNama" value={formData.waliNama} onChange={handleChange} placeholder="Nama Lengkap" width="half" />
                          <InputField label="NIK Wali" name="waliNik" value={formData.waliNik} onChange={handleChange} placeholder="16 digit angka" width="half" isNumber={true} />
                          <InputField label="Tahun Lahir" name="waliTahunLahir" value={formData.waliTahunLahir} onChange={handleChange} placeholder="Contoh: 1970" width="half" isNumber={true} />
                          <SelectField label="Pendidikan" name="waliPendidikan" value={formData.waliPendidikan} onChange={handleChange} width="half" options={optsPendidikan} />
                          <SelectField label="Pekerjaan" name="waliPekerjaan" value={formData.waliPekerjaan} onChange={handleChange} width="half" options={optsPekerjaan} />
                          <SelectField label="Penghasilan" name="waliPenghasilan" value={formData.waliPenghasilan} onChange={handleChange} width="half" options={optsPenghasilan} />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12 text-slate-400 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                        <User size={48} className="mb-3 opacity-20" />
                        <p className="font-medium">Data Wali dilewati.</p>
                        <p className="text-sm">Silakan klik tombol "Selanjutnya"</p>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 5: AKADEMIK & FISIK */}
                {step === 5 && (
                  <div className="animate-fadeIn">
                    <SectionTitle icon={GraduationCap} title="Data Periodik & Akademik" subtitle="Informasi fisik dan sekolah asal." />
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Kolom Kiri */}
                      <div className="space-y-4">
                        <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                          <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                            <GraduationCap size={18} /> Sekolah Asal
                          </h3>
                          {/* RESPONSIVE UPDATE: Menggunakan lg:grid-cols-2 agar di Tablet (md) tetap 1 kolom sehingga tidak sempit */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-4">
                            <InputField label="Nama Sekolah Asal" name="sekolahAsal" value={formData.sekolahAsal} onChange={handleChange} placeholder="SMP/MTS..." />
                            <InputField label="Alamat Sekolah" name="alamatSekolahAsal" value={formData.alamatSekolahAsal} onChange={handleChange} placeholder="Lokasi sekolah asal" required={false} />
                            <InputField label="No. Seri Ijazah" name="noIjazah" value={formData.noIjazah} onChange={handleChange} placeholder="DN-XX Dlx..." />
                            <InputField label="No. Peserta UN SMP" name="noAkta" value={formData.noAkta} onChange={handleChange} placeholder="Jika ada" required={false} />
                          </div>
                        </div>

                        <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                           <h3 className="font-bold text-orange-900 mb-4 flex items-center gap-2">
                            <MapPin size={18} /> Jarak Tempuh
                          </h3>
                          {/* RESPONSIVE UPDATE: Menggunakan lg:grid-cols-2 */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-4">
                            <InputField label="Jarak (KM)" name="jarakSekolah" value={formData.jarakSekolah} onChange={handleChange} placeholder="1.5" width="half" isNumber={true} />
                            <InputField label="Waktu (Menit)" name="waktuTempuh" value={formData.waktuTempuh} onChange={handleChange} placeholder="30" width="half" isNumber={true} />
                          </div>
                        </div>
                      </div>

                      {/* Kolom Kanan */}
                      <div className="space-y-4">
                        <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
                          <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                            <Heart size={18} /> Data Fisik
                          </h3>
                          {/* RESPONSIVE UPDATE: Menggunakan lg:grid-cols-2 */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-4">
                            <InputField label="Berat (Kg)" name="beratBadan" value={formData.beratBadan} onChange={handleChange} placeholder="45" width="half" isNumber={true} />
                            <InputField label="Tinggi (cm)" name="tinggiBadan" value={formData.tinggiBadan} onChange={handleChange} placeholder="155" width="half" isNumber={true} />
                            <InputField label="Lingkar Kepala (cm)" name="lingkarKepala" value={formData.lingkarKepala} onChange={handleChange} placeholder="50" width="full" isNumber={true} />
                          </div>
                        </div>

                         <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                          <h3 className="font-bold text-purple-900 mb-4 flex items-center gap-2">
                            <Users size={18} /> Keluarga
                          </h3>
                           {/* RESPONSIVE UPDATE: Menggunakan lg:grid-cols-2 */}
                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-4">
                            <InputField label="Nomor Kartu Keluarga" name="noKK" value={formData.noKK} onChange={handleChange} placeholder="16 digit" width="full" isNumber={true} icon={Hash} />
                             <InputField label="Anak ke-" name="anakKe" value={formData.anakKe} onChange={handleChange} placeholder="1" width="half" isNumber={true} />
                             <InputField label="Jml Saudara" name="jmlSaudara" value={formData.jmlSaudara} onChange={handleChange} placeholder="2" width="half" isNumber={true} />
                             <InputField label="Hobi" name="hobby" value={formData.hobby} onChange={handleChange} placeholder="Olahraga..." width="half" required={false} />
                             <InputField label="Cita-cita" name="citaCita" value={formData.citaCita} onChange={handleChange} placeholder="Guru..." width="half" required={false} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* NAVIGATION BUTTONS */}
                <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all font-semibold shadow-sm"
                    >
                      <ChevronLeft size={20} className="mr-1" /> Sebelumnya
                    </button>
                  ) : (
                    <div></div> 
                  )}

                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 md:flex-none flex items-center justify-center px-8 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all font-semibold"
                    >
                      Selanjutnya <ChevronRight size={20} className="ml-1" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 md:flex-none flex items-center justify-center px-10 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-200 transition-all font-semibold disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-95"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div> Menyimpan...</span>
                      ) : (
                        <>
                          <Save size={20} className="mr-2" /> Simpan
                        </>
                      )}
                    </button>
                  )}
                </div>

              </form>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm">© 2024 Sistem Informasi Sekolah. Data dilindungi privasi.</p>
          </div>
        </div>

        <style>{`
          .animate-fadeIn {
            animation: fadeIn 0.4s ease-out forwards;
          }
          .animate-slideDown {
            animation: slideDown 0.3s ease-out forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </>
  );
}