<div align="center">

<img src="./client/public/distromatch_logo.png" width="150" alt="DistroMatch">

<h1>DistroMatch</h1>

**Sana özel Linux dağıtımını keşfet**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

*Birkaç basit soru ile ihtiyaçlarına ve tercihlerine en uygun Linux dağıtımını saniyeler içinde bul.*

[Testi Başlat](#-başlarken) • [Özellikler](#-özellikler) • [Katkıda Bulun](#-katkıda-bulunma)

</div>

---

## 📋 İçindekiler

- [Hakkında](#-hakkında)
- [Özellikler](#-özellikler)
- [Teknolojiler](#-teknolojiler)
- [Başlarken](#-başlarken)
- [Kullanım](#-kullanım)
- [Proje Yapısı](#-proje-yapısı)
- [Katkıda Bulunma](#-katkıda-bulunma)
- [Lisans](#-lisans)

---

## 🎯 Hakkında

**DistroMatch**, Linux dünyasına yeni adım atan veya mevcut dağıtımını değiştirmek isteyen kullanıcılara rehberlik eden interaktif bir quiz uygulamasıdır. Kullanım amacınıza, deneyim seviyenize ve tercihlerinize göre size en uygun Linux dağıtımını önerir.

### 🎨 Neden DistroMatch?

- ⚡ **Hızlı ve Kolay**: Sadece birkaç soru ile sonuç alın
- 🎭 **Eğlenceli**: Her dağıtım için hazırlanmış esprili başlıklar ve açıklamalar
- 📱 **Responsive**: Masaüstü, tablet ve mobil cihazlarda mükemmel çalışır
- 🌙 **Modern Tasarım**: Zarif dark mode ve smooth animasyonlar
- 📊 **Karşılaştırma**: Farklı dağıtımları yan yana karşılaştırın
- 🔗 **Paylaşım**: Sonuçlarınızı kolayca paylaşın

---

## ✨ Özellikler

### 🧪 İnteraktif Quiz
- Kullanım amacınıza göre özelleştirilmiş sorular
- İlerleme çubuğu ile görsel geri bildirim
- Soruları geçmişe dönüp değiştirme imkanı

### 🎨 Sonuç Ekranı
- Önerilen dağıtım için detaylı kart görünümü
- Screenshot önizleme
- Desktop environment bilgisi
- İndirme linkine hızlı erişim
- Dağıtıma özel renk paleti

### 📤 Sosyal Paylaşım
- Quiz sonuçlarınızı görsel olarak kaydedin
- html2canvas ile yüksek kaliteli ekran görüntüsü
- Sosyal medyada kolayca paylaşın

### 💾 İlerleme Kaydetme
- Quiz'i yarıda kesip daha sonra devam edin
- localStorage ile otomatik kaydetme
- İlerlemenizi kaybetmeyin

---

## 🛠 Teknolojiler

### Frontend
- **React** 18.3.1 - UI bileşenleri
- **TypeScript** 5.6.3 - Tip güvenliği
- **Vite** 5.4.20 - Hızlı geliştirme ortamı
- **Wouter** 3.3.5 - Minimalist routing
- **Tailwind CSS** 3.4.17 - Utility-first styling
- **Framer Motion** 11.13.1 - Smooth animasyonlar
- **Lucide React** - Modern ikonlar

### UI Kütüphanesi
- **Radix UI** - Erişilebilir primitive bileşenler
- **React Hook Form** 7.55.0 - Form yönetimi
- **Zod** 3.24.2 - Schema validation
- **TanStack Query** 5.60.5 - Server state yönetimi
- **html2canvas** 1.4.1 - Ekran görüntüsü

---

## 🚀 Başlarken

### Gereksinimler

- **Node.js** 18.x veya üzeri
- **npm** veya **yarn**

### Kurulum

1. **Projeyi klonlayın**
   ```bash
   git clone https://github.com/samirrhashimov/distromatch.git
   cd distromatch
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

4. **Geliştirme sunucusunu başlatın**
   ```bash
   npm run dev
   ```

5. **Tarayıcıda açın**
   ```
   http://localhost:5000
   ```

### Production Build

```bash
# Production build oluştur
npm run build

# Production sunucusunu başlat
npm start
```

---

## 💡 Kullanım

### Quiz'i Başlatma

1. Ana sayfada **"Teste Başla"** butonuna tıklayın
2. Sorulara cevap verin
3. İlerleme çubuğunu takip edin
4. Sonuç ekranında önerinizi görün

### Sonuçları Paylaşma

1. Sonuç ekranında **"Paylaş"** butonuna tıklayın
2. Otomatik olarak ekran görüntüsü oluşturulacak
3. İstediğiniz platformda paylaşın

---

## 📁 Proje Yapısı

```
distromatch/
├── client/                 # Frontend uygulaması
│   ├── public/            # Static dosyalar
│   ├── src/
│   │   ├── components/    # React bileşenleri
│   │   │   ├── ui/       # Shadcn UI bileşenleri
│   │   │   ├── Header.tsx
│   │   │   ├── ResultsScreen.tsx
│   │   │   └── ...
│   │   ├── data/         # Statik veri
│   │   │   ├── distros.ts
│   │   │   └── roasts.ts
│   │   ├── pages/        # Sayfa bileşenleri
│   │   │   ├── home.tsx
│   │   │   ├── Quiz.tsx
│   │   │   ├── Results.tsx
│   │   │   └── Compare.tsx
│   │   ├── hooks/        # Custom hooks
│   │   ├── lib/          # Utility fonksiyonlar
│   │   ├── App.tsx       # Ana uygulama
│   │   └── main.tsx      # Giriş noktası
│   └── index.html
├── server/                # Backend uygulaması
│   ├── index.ts          # Express sunucu
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Veritabanı işlemleri
│   └── ...
├── shared/               # Ortak tipler ve şemalar
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

---

## 🎨 Desteklenen Dağıtımlar

DistroMatch veritabanında **39 farklı Linux dağıtımı** bulunmaktadır:

| # | Dağıtım | Desktop Environment | Tagline |
|---|---------|---------------------|---------|
| 1 | **AlmaLinux** | GNOME | CloudLinux'un kurumsal hediyesi |
| 2 | **Alpine Linux** | None | Docker containerlarının gizli kahramanı |
| 3 | **antiX** | IceWM/Fluxbox | Eski bilgisayarların kurtarıcısı |
| 4 | **Arch Linux** | None | btw I use Arch |
| 5 | **Artix Linux** | None (seçimli) | Arch ama systemd olmadan |
| 6 | **Bazzite** | KDE Plasma | SteamOS ama PC için |
| 7 | **CachyOS** | KDE Plasma | Arch'ın performans canavarı |
| 8 | **Debian** | GNOME | Tüm dağıtımların dedesi |
| 9 | **Deepin** | DDE | En güzel masaüstü ortamının sahibi |
| 10 | **Devuan** | Xfce | Debian olmasını isterdim ama systemd istemiyorum |
| 11 | **elementary OS** | Pantheon | macOS'a en yakın Linux deneyimi |
| 12 | **EndeavourOS** | KDE Plasma | Arch'ı seviyorum ama kurulum istemiyorum |
| 13 | **Fedora** | GNOME | Red Hat'in açık kaynak laboratuvarı |
| 14 | **Garuda Linux** | KDE Plasma (Dr460nized) | Göz zevkine önem verenler için Arch |
| 15 | **Gentoo** | None | Her şeyi derleyeceksin ve seveceksin |
| 16 | **Kali Linux** | Xfce | Hackerların vazgeçilmez arkadaşı |
| 17 | **KDE neon** | KDE Plasma | KDE'nin en taze hali |
| 18 | **Kubuntu** | KDE Plasma | Ubuntu'nun KDE lezzeti |
| 19 | **Linux Lite** | Xfce | Windows kullanıcıları için hafif geçiş |
| 20 | **Linux Mint** | Cinnamon | Windows'tan kaçanların ilk durağı |
| 21 | **Lubuntu** | LXQt | Ubuntu'nun en hafif tadı |
| 22 | **Manjaro** | KDE Plasma | Arch'ı herkes için erişilebilir kılan dağıtım |
| 23 | **MX Linux** | Xfce | Sistemdsiz Debian'ın en şık hali |
| 24 | **NixOS** | None (yapılandırılabilir) | Sistemini kod olarak tanımla |
| 25 | **Nobara** | KDE Plasma | GloriousEggroll'un oyuncu rüyası |
| 26 | **OpenMandriva** | KDE Plasma | Mandriva'nın yaşayan mirası |
| 27 | **openSUSE Tumbleweed** | KDE Plasma | Rolling release ama profesyonel kalitede |
| 28 | **Parrot Security** | MATE | Kali'nin daha günlük kullanılabilir kuzeni |
| 29 | **Pop!_OS** | COSMIC/GNOME | NVIDIA kullanıcılarının en yakın dostu |
| 30 | **Puppy Linux** | JWM/Openbox | USB'den çalışan minik dev |
| 31 | **Qubes OS** | Xfce | Paranoyakların tercihi |
| 32 | **Rocky Linux** | GNOME | CentOS'un gerçek halefi |
| 33 | **Slackware** | None (seçimli) | En eski ve en saf Linux deneyimi |
| 34 | **Solus** | Budgie | Masaüstü için sıfırdan tasarlanmış distro |
| 35 | **Tails** | GNOME | İz bırakmadan internette gezin |
| 36 | **Ubuntu** | GNOME | Linux dünyasının en popüler yüzü |
| 37 | **Void Linux** | None | Bağımsızlığın ve minimalizmin simgesi |
| 38 | **Xubuntu** | Xfce | Xfce ve Ubuntu'nun mükemmel uyumu |
| 39 | **Zorin OS** | GNOME (modified) | Windows'tan geçiş yapmak isteyenlerin rüyası |

---

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! İster hata raporu, ister yeni özellik önerisi, ister kod katkısı olsun, her türlü katkı değerlidir.

### Katkı Adımları

1. **Fork** edin
2. Feature branch oluşturun (`git checkout -b feature/harika-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Harika bir özellik ekledim'`)
4. Branch'inizi push edin (`git push origin feature/harika-ozellik`)
5. **Pull Request** açın

### Yeni Dağıtım Ekleme

`client/src/data/distros.ts` dosyasına yeni dağıtım bilgilerini ekleyebilirsiniz:

```typescript
 "id": "dagitim_ismi",
        "name": "Dağıtım İsmi",
        "defaultDE": "None",
        "availableDEs": ["dagıtım_1", "dagitim_2", "dagitim_3", "dagitim_4", "dagitim_5", "dagitim_6"],
        "base": "base_dagitim",
        "focus": ["focus_1", "focus_2", "focus_3", "focus_4", "focus_5", "focus_6"],
        "nvidiaSupport": "nvidia_support",
        "minRAM": 0.5,
        "recommendedRAM": 2,
        "difficulty": "difficulty",
        "rolling": true,
        "systemd": false,
        "downloadUrl": "download_url",
        "colorPalette": ["#478061", "#2E5E45", "#1A3D2B"],
        "tagline": "tagline",
        "pros": ["pros_1", "pros_2", "pros_3", "pros_4", "pros_5", "pros_6"],
        "cons": ["cons_1", "cons_2", "cons_3", "cons_4", "cons_5", "cons_6"]
```

---

## 📝 Lisans

Bu proje [MIT lisansı](LICENSE) altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakınız.

---

## 🙏 Teşekkürler

- **Linux Topluluğu** - İlham ve destek için
- **Tüm Katkıda Bulunanlar** - Projeyi geliştiren herkese teşekkürler
- **Açık Kaynak Kütüphaneler** - Kullandığımız harika araçlar için

---

## 📧 İletişim

Sorularınız veya önerileriniz için:

- **GitHub Issues**: [Sorun bildir](https://github.com/yusufipk/distromatch/issues)

---

<div align="center">

**⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın! ⭐**

</div>
