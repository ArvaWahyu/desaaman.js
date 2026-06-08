# Login Credentials untuk Desa Aman

## ✅ MASALAH LOGIN SUDAH DIPERBAIKI!

Perbaikan yang dilakukan:
- ✅ Update NEXTAUTH_SECRET dengan key yang kuat
- ✅ Ganti dari `next-auth/react` signIn ke server actions
- ✅ Fix CSRF token issue pada NextAuth v5
- ✅ Implementasi proper error handling

---

## 🔐 Admin Login
**URL:** http://localhost:3000/admin/login

```
Username/Email: admin
Password: admin
```

---

## 👤 User Login (Test Account)
**URL:** http://localhost:3000/login

```
Email: test@test.com
Password: test123
```

---

## 📋 User yang Sudah Terdaftar

1. **Admin**
   - Email: `admin`
   - Role: ADMIN
   - Password: `admin`

2. **Test User**
   - Email: `test@test.com`
   - Role: USER
   - Password: `test123`

3. **Arva Wahyu**
   - Email: `arvawahyu@gmail.com`
   - Role: USER
   - Password: (sudah diset sendiri saat register)

4. **Leonardo**
   - Email: `leoardo.3113@gmail.com`
   - Role: USER
   - Password: (sudah diset sendiri saat register)

---

## 🚀 Cara Login

### Admin:
1. Buka http://localhost:3000/admin/login
2. Masukkan username: `admin`
3. Masukkan password: `admin`
4. Klik "Masuk Admin"
5. ✅ Akan otomatis redirect ke `/admin/dashboard`

### User:
1. Buka http://localhost:3000/login
2. Masukkan email: `test@test.com`
3. Masukkan password: `test123`
4. Klik "Masuk"
5. ✅ Akan otomatis redirect ke `/beranda`

---

## ⚠️ Troubleshooting

Jika masih tidak bisa login:

1. **Clear browser cookies dan cache** (PENTING!)
   - Chrome: Ctrl+Shift+Delete → Pilih "Cookies and other site data"
   - Firefox: Ctrl+Shift+Delete → Pilih "Cookies"
   
2. **Gunakan Incognito/Private mode** untuk testing

3. **Restart browser** sepenuhnya (tutup semua window)

4. **Check server logs** di terminal untuk melihat error messages

5. **Restart dev server**:
   ```bash
   # Tekan Ctrl+C di terminal
   npm run dev
   ```

---

## 🔧 Technical Details

- Authentication menggunakan **NextAuth v5** (next-auth@beta)
- Password di-hash menggunakan **bcryptjs**
- Session menggunakan **JWT strategy**
- Database: **PostgreSQL** via Supabase
- **Server Actions** digunakan untuk login (bukan client-side signIn)
- CSRF Protection enabled untuk keamanan

---

## 🆕 Perubahan dari Versi Sebelumnya

### Yang Sudah Diperbaiki:
1. **MissingCSRF Error** → Fixed dengan menggunakan server actions
2. **Client-side signIn** → Diganti dengan server actions yang proper
3. **NEXTAUTH_SECRET** → Updated dengan key yang strong
4. **Error Handling** → Improved dengan AuthError catching

### File yang Diubah:
- `features/auth/actions/login.action.ts` (NEW)
- `features/auth/components/LoginForm.tsx` (UPDATED)
- `app/(admin-auth)/admin/login/page.tsx` (UPDATED)
- `features/auth/services/auth.service.ts` (UPDATED)
- `lib/auth.ts` (UPDATED - added debug mode)
- `.env` (UPDATED - new NEXTAUTH_SECRET)

---

## 📞 Support

Jika masih ada masalah, check:
1. Terminal server logs untuk error messages
2. Browser console (F12) untuk client-side errors
3. Network tab (F12) untuk melihat API requests
