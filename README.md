# Desa Aman

Sistem Pelaporan Masyarakat berbasis web untuk Desa.

## Tech Stack

- **Frontend**: Next.js 16 + TypeScript
- **Database**: Prisma ORM + Supabase PostgreSQL
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Deployment**: Docker

## Fitur

### Fitur User
- Registrasi & Login
- Dashboard dengan statistik pengaduan
- Tombol Panic untuk laporan darurat dengan GPS
- Buat pengaduan (17 kategori)
- Pilih lokasi via Google Maps picker
- Swipe to confirm
- Riwayat semua laporan
- Edit profil dengan foto profil

### Fitur Admin
- Dashboard statistik
- Kelola pengaduan (update status)
- Kelola laporan darurat
- Manajemen pengguna (blokir/unblock, reset password, hapus)
- Export data user ke CSV

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (local atau Supabase)

### Installation

```bash
# Clone repository
git clone <repository-url>
cd desaaman.js-master

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env dengan database URL Anda

# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed database (optional)
npx prisma db seed

# Run development server
npm run dev
```

### Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/desaaman
DIRECT_URL=postgresql://user:password@localhost:5432/desaaman
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (admin)/           # Admin pages
│   ├── (admin-auth)/      # Admin auth pages
│   ├── (auth)/            # User auth pages
│   ├── (user)/            # User pages
│   └── api/               # API routes
├── components/             # Reusable components
│   ├── layout/            # Layout components (PageContainer, PageHeader, etc)
│   └── ui/                # UI components (Button, Input, etc)
├── features/              # Feature modules
│   ├── auth/              # Authentication
│   ├── admin/             # Admin features
│   ├── pengaduan/         # Pengaduan (complaints)
│   ├── darurat/           # Emergency reports
│   ├── profil/            # User profile
│   ├── beranda/          # Dashboard
│   └── riwayat/          # History
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities (auth, prisma, utils)
├── prisma/               # Database schema
└── types/                # TypeScript types
```

## Design System

### Container
```jsx
<PageContainer className="py-6 space-y-6">
```

### Card
```jsx
<ContentCard>
  {/* content */}
</ContentCard>
```

### Form Inputs
- Input: `h-11 rounded-xl`
- Button: `h-11 rounded-xl`
- Select: `h-11 rounded-xl`

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profil` | Get user profile |
| POST | `/api/login` | User login |
| GET | `/api/auth/[...nextauth]` | NextAuth routes |

## Database Schema

### User
- id, email, password, nama
- nomorTelepon, alamat, fotoProfil
- role (USER/ADMIN), isBlocked

### Pengaduan
- id, nomorTiket, judul, deskripsi
- lokasi, fotoUrl, status
- userId, kategoriId

### LaporanDarurat
- id, jenis, latitude, longitude
- deskripsi, status
- userId

### KategoriPengaduan
- id, nama, kelompok, kode

## Scripts

```bash
npm run dev        # Development server
npm run build       # Production build
npm run start       # Start production server
npm run lint        # Run ESLint
npx prisma studio   # Open Prisma Studio
npx prisma db push  # Push schema changes
npx prisma seed    # Seed database
```

## License

MIT