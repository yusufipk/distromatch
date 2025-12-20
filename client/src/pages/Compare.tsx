import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, XCircle, Minus } from 'lucide-react';
import Header from '@/components/Header';
import { distros, type Distro } from '@shared/distros';

export default function Compare() {
    const [, setLocation] = useLocation();
    const [selectedDistros, setSelectedDistros] = useState<Distro[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDistros = distros.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleDistro = (distro: Distro) => {
        if (selectedDistros.find(d => d.id === distro.id)) {
            setSelectedDistros(selectedDistros.filter(d => d.id !== distro.id));
        } else if (selectedDistros.length < 3) {
            setSelectedDistros([...selectedDistros, distro]);
        }
    };

    const CompareRow = ({ label, values }: { label: string; values: (string | number | boolean)[] }) => (
        <div className="grid grid-cols-4 gap-4 border-b border-white/[0.04] py-5">
            <div className="text-sm font-medium text-white/40">{label}</div>
            {values.map((value, i) => (
                <div key={i} className="text-sm text-white/70">
                    {typeof value === 'boolean' ? (
                        value ? <CheckCircle className="w-4 h-4 text-emerald-400/60" /> : <XCircle className="w-4 h-4 text-white/20" />
                    ) : (
                        <span className="font-medium">{value}</span>
                    ) || <Minus className="w-4 h-4 text-white/10" />}
                </div>
            ))}
        </div>
    );

    return (
        <div className="relative min-h-screen bg-[#0a0a0f]">
            {/* Subtle gradient background */}
            <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />

            <Header />

            <div className="relative z-10 container mx-auto px-6 pt-28 pb-12 max-w-5xl">
                <div className="flex items-center gap-4 mb-10">
                    <button
                        onClick={() => setLocation('/')}
                        className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.06] transition-colors group"
                    >
                        <ArrowLeft className="w-5 h-5 text-white/40 group-hover:text-white/70 transition-colors" />
                    </button>
                    <h1 className="text-3xl font-semibold text-white tracking-tight">
                        Dağıtımları Karşılaştır
                    </h1>
                </div>

                {/* Search and Selection */}
                <div className="mb-10">
                    <input
                        type="text"
                        placeholder="Dağıtım ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-5 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-white placeholder-white/20 focus:outline-none focus:border-white/10 focus:bg-white/[0.04] transition-all"
                    />

                    {searchTerm && (
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                            {filteredDistros.slice(0, 12).map(distro => {
                                const isSelected = selectedDistros.find(d => d.id === distro.id);
                                return (
                                    <motion.button
                                        key={distro.id}
                                        onClick={() => toggleDistro(distro)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`px-4 py-2 text-sm rounded-lg border transition-all ${isSelected
                                                ? 'bg-white text-[#0a0a0f] border-white'
                                                : 'bg-white/[0.02] border-white/[0.06] text-white/50 hover:bg-white/[0.04] hover:border-white/[0.1]'
                                            }`}
                                    >
                                        {distro.name}
                                    </motion.button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Comparison Table */}
                {selectedDistros.length > 0 && (
                    <div className="bg-white/[0.01] border border-white/[0.04] rounded-2xl p-8 backdrop-blur-sm">
                        <div className="grid grid-cols-4 gap-4 mb-8">
                            <div className="flex items-center">
                                <span className="text-xs font-semibold uppercase tracking-widest text-white/20">Seçili</span>
                            </div>
                            {[0, 1, 2].map(i => (
                                <div key={i} className="flex-1">
                                    {selectedDistros[i] ? (
                                        <div
                                            className="group relative p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] cursor-pointer hover:border-white/20 transition-all"
                                            onClick={() => setSelectedDistros(selectedDistros.filter((_, idx) => idx !== i))}
                                        >
                                            <h3 className="text-base font-semibold text-white">{selectedDistros[i].name}</h3>
                                            <p className="text-xs text-white/30 mt-1 line-clamp-1">{selectedDistros[i].tagline}</p>
                                            <div className="absolute -top-2 -right-2 w-5 h-5 bg-white/[0.06] border border-white/10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Minus className="w-3 h-3 text-white/40" />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-full min-h-[72px] flex items-center justify-center rounded-xl border border-dashed border-white/[0.04] text-xs font-medium text-white/10">
                                            Boş
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {selectedDistros.length >= 1 && (
                            <div className="space-y-1">
                                <CompareRow
                                    label="Taban"
                                    values={selectedDistros.map(d => d.base)}
                                />
                                <CompareRow
                                    label="Zorluk"
                                    values={selectedDistros.map(d => d.difficulty)}
                                />
                                <CompareRow
                                    label="Min RAM"
                                    values={selectedDistros.map(d => `${d.minRAM} GB`)}
                                />
                                <CompareRow
                                    label="Önerilen RAM"
                                    values={selectedDistros.map(d => `${d.recommendedRAM} GB`)}
                                />
                                <CompareRow
                                    label="Rolling Release"
                                    values={selectedDistros.map(d => d.rolling)}
                                />
                                <CompareRow
                                    label="systemd"
                                    values={selectedDistros.map(d => d.systemd)}
                                />
                                <CompareRow
                                    label="NVIDIA Desteği"
                                    values={selectedDistros.map(d => d.nvidiaSupport)}
                                />
                                <CompareRow
                                    label="Varsayılan DE"
                                    values={selectedDistros.map(d => d.defaultDE)}
                                />
                            </div>
                        )}

                        <div className="mt-10 flex justify-end">
                            <button
                                onClick={() => setSelectedDistros([])}
                                className="px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/40 text-sm font-medium hover:bg-white/[0.06] hover:text-white/60 transition-all"
                            >
                                Tümünü Sıfırla
                            </button>
                        </div>
                    </div>
                )}

                {selectedDistros.length === 0 && !searchTerm && (
                    <div className="text-center py-20">
                        <p className="text-white/20 font-medium">Karşılaştırmak için dağıtım seçin</p>
                    </div>
                )}
            </div>
        </div>
    );
}
