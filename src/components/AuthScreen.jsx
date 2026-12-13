import React, { useState } from 'react';
import {
  Calculator,
  Lock,
  Mail,
  User,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { EXCLUSIVE_ACCESS_CODE } from '../data/presets';

export default function AuthScreen({ onLoginSuccess }) {
  const [mode, setMode] = useState('activate');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      setErrorMsg('Email dan kata sandi wajib diisi.');
      return;
    }

    const usersRaw = localStorage.getItem('cuanpro_2027_users');
    const users = usersRaw ? JSON.parse(usersRaw) : {};

    if (mode === 'activate') {
      if (!name.trim()) {
        setErrorMsg('Nama pemilik atau nama usaha wajib diisi.');
        return;
      }
      if (accessCode.trim().toUpperCase() !== EXCLUSIVE_ACCESS_CODE) {
        setErrorMsg(
          `Kode Akses salah. Masukkan kode pembeli resmi dari Lynk.id (${EXCLUSIVE_ACCESS_CODE}).`
        );
        return;
      }

      const newUser = {
        name: name.trim(),
        email: cleanEmail,
        password: password.trim(),
        activatedAt: new Date().toISOString(),
      };

      users[cleanEmail] = newUser;
      localStorage.setItem('cuanpro_2027_users', JSON.stringify(users));
      localStorage.setItem('cuanpro_2027_session', JSON.stringify(newUser));
      onLoginSuccess(newUser);
    } else {
      const existing = users[cleanEmail];
      if (!existing) {
        setErrorMsg('Email belum diaktifkan di perangkat ini. Pilih tab Aktivasi Pembeli.');
        return;
      }
      if (existing.password !== password.trim()) {
        setErrorMsg('Kata sandi tidak sesuai. Silakan periksa kembali.');
        return;
      }
      localStorage.setItem('cuanpro_2027_session', JSON.stringify(existing));
      onLoginSuccess(existing);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-4 py-8">
      <div className="max-w-md w-full mx-auto my-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OFFICIAL APP BY @ISIDOMPET.IN</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2.5">
            <span className="p-2 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-400 text-slate-950 shadow-lg">
              <Calculator className="w-6 h-6" />
            </span>
            <span>
              CUANPRO <span className="text-amber-400">2027</span>
            </span>
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Sistem Kalkulator HPP, Harga Jual, BEP & Bagi Hasil Otomatis untuk UMKM Pemula.
          </p>
        </div>

        <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-3xl p-5 sm:p-7 shadow-2xl">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-950/60 rounded-2xl border border-white/10 mb-5">
            <button
              type="button"
              onClick={() => {
                setMode('activate');
                setErrorMsg('');
              }}
              className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                mode === 'activate'
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Aktivasi Pembeli
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
              }}
              className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Masuk Akun
            </button>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-500/15 border border-rose-400/40 text-rose-200 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'activate' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nama Pemilik / Nama Usaha
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Dapur Takjil Bu Ani"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/60 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Email Aktif
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/60 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/60 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {mode === 'activate' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-amber-300">
                    Kode Akses Aktivasi (Lynk.id)
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Contoh: <strong className="text-amber-300">{EXCLUSIVE_ACCESS_CODE}</strong>
                  </span>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                    placeholder="Masukkan kode akses pembeli"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-amber-400/10 border border-amber-400/40 text-sm font-bold tracking-wider text-amber-200 placeholder-amber-200/40 focus:outline-none focus:border-amber-300"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <span>{mode === 'activate' ? 'Aktifkan CUANPRO 2027' : 'Buka Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-400">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Akses selamanya tanpa langganan bulanan. Data tersimpan aman di perangkat Anda.</span>
          </div>
        </div>
      </div>

      <footer className="text-center mt-8 text-xs text-slate-400">
        Dikembangkan oleh{' '}
        <a
          href="https://instagram.com/isidompet.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-300 font-semibold hover:underline"
        >
          @isidompet.in
        </a>
      </footer>
    </div>
  );
}