import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, XCircle, Minus } from 'lucide-react';
import Header from '@/components/Header';
import DynamicBackground from '@/components/DynamicBackground';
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
        <div className="grid grid-cols-4 gap-4 border-b border-white/10 py-4">
            <div className="font-medium text-gray-300">{label}</div>
            {values.map((value, i) => (
                <div key={i} className="text-white">
                    {typeof value === 'boolean' ? (
                        value ? <CheckCircle className="w-5 h-5 text-green-400" /> : <XCircle className="w-5 h-5 text-red-400" />
                    ) : value || <Minus className="w-5 h-5 text-gray-500" />}
                </div>
            ))}
        </div>
    );

    return (
        <div className="relative min-h-screen">
            <DynamicBackground colors={['#1a1a2e', '#16213e', '#0f3460']} />
            <Header />

            <div className="relative z-10 container mx-auto px-4 pt-24 pb-12">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => setLocation('/')}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                        <ArrowLeft className="w-6 h-6 text-white" />
                    </button>
                    <h1 className="text-4xl font-bold text-white font-['Space_Grotesk']">
                        Dağıtımları Karşılaştır
                    </h1>
                </div>

                {selectedDistros.length === 0 && (
                    <div className="mb-8">
                        <input
                            type="text"
                            placeholder="Dağıtım ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                        />
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                            {filteredDistros.slice(0, 12).map(distro => (
                                <motion.button
                                    key={distro.id}
                                    onClick={() => toggleDistro(distro)}
                                    whileHover={{ scale: 1.05 }}
                                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
                                >
                                    {distro.name}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                )}

                {selectedDistros.length > 0 && (
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                        <div className="flex gap-4 mb-6">
                            {[0, 1, 2].map(i => (
                                <div key={i} className="flex-1">
                                    {selectedDistros[i] ? (
                                        <div
                                            className="p-4 rounded-xl border border-white/20 cursor-pointer hover:border-red-500 transition-colors"
                                            onClick={() => setSelectedDistros(selectedDistros.filter((_, idx) => idx !== i))}
                                        >
                                            <h3 className="text-xl font-bold text-white">{selectedDistros[i].name}</h3>
                                            <p className="text-sm text-gray-400 mt-1">{selectedDistros[i].tagline}</p>
                                        </div>
                                    ) : (
                                        <div className="p-4 rounded-xl border border-dashed border-white/20 text-center text-gray-500">
                                            Dağıtım Seç
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {selectedDistros.length >= 2 && (
                            <div>
                                <CompareRow
                                    label="Temel"
                                    values={selectedDistros.map(d => d.base)}
                                />
                                <CompareRow
                                    label="Zorluk"
                                    values={selectedDistros.map(d => d.difficulty)}
                                />
                                <CompareRow
                                    label="Min RAM (GB)"
                                    values={selectedDistros.map(d => d.minRAM)}
                                />
                                <CompareRow
                                    label="Önerilen RAM (GB)"
                                    values={selectedDistros.map(d => d.recommendedRAM)}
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

                        {selectedDistros.length > 0 && (
                            <button
                                onClick={() => setSelectedDistros([])}
                                className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg transition-all"
                            >
                                Sıfırla
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
