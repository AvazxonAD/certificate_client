# Ma'lumotnoma Boshqaruvchisi Kliyenti

Ma'lumotnoma boshqaruvi uchun zamonaviy React + JavaScript ilovasi.

## Xususiyatlar

- 🎨 Tailwind CSS bilan zamonaviy UI
- ⚡ Tez rivojlantirish uchun Vite
- 🎯 Navigatsiya uchun React Router
- 📱 Responsive dizayn
- 🎨 Komponent-asoslangan arxitektura
- 🇺🇿 O'zbek tilida interfeys

## Loyiha Tuzilishi

```
src/
├── components/          # Qayta ishlatiladigan UI komponentlar
│   ├── ui/             # Asosiy UI komponentlar (Button, Input, Card)
│   ├── layout/         # Layout komponentlari (Header, Layout)
│   ├── common/         # Umumiy komponentlar
│   └── forms/          # Forma komponentlari
├── pages/              # Sahifa komponentlari
│   ├── auth/           # Autentifikatsiya sahifalari
│   └── dashboard/      # Boshqaruv paneli sahifalari
├── hooks/              # Maxsus React hooks
├── utils/              # Yordamchi funksiyalar
├── services/           # API servislari
├── constants/          # Ilova konstantalari
├── assets/             # Statik fayllar
└── styles/             # Global uslublar
```

## Boshlash

1. Bog'liqliklarni o'rnating:
   ```bash
   npm install
   ```

2. Environment o'zgaruvchilarini nusxalang:
   ```bash
   cp .env.example .env
   ```

3. Development serverni ishga tushiring:
   ```bash
   npm run dev
   ```

4. Brauzeringizda [http://localhost:3000](http://localhost:3000) ni oching.

## Mavjud Skriptlar

- `npm run dev` - Development serverni ishga tushirish
- `npm run build` - Production uchun build qilish
- `npm run preview` - Production build ni preview qilish
- `npm run lint` - ESLint ni ishga tushirish

## Texnologiya Stack

- **React 18** - UI framework
- **JavaScript (ES6+)** - Dasturlash tili
- **Vite** - Build vositasi
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Lucide React** - Ikonlar
- **ESLint** - Kod linting

## Rivojlantirish Yo'riqnomalari

- Barcha komponent va yordamchi funksiyalar uchun JavaScript dan foydalaning
- Belgilangan papka tuzilishiga rioya qiling
- `@/` prefiksi bilan absolute importlardan foydalaning
- Tailwind CSS bilan responsive dizayn amalga oshiring
- `ui/` papkasida qayta ishlatiladigan komponentlar yarating
- O'zbek tilida interfeys matnlarini yozing

## Sahifalar

- **Bosh Sahifa** - Landing page va xususiyatlar
- **Kirish** - Foydalanuvchi autentifikatsiyasi
- **Ro'yxatdan O'tish** - Yangi hisob yaratish
- **Boshqaruv Paneli** - Ma'lumotnomalarni boshqarish interfeysi