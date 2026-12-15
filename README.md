# Medipay landing page

Situs statis dengan Astro 5 (Node 20+).

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # hasil di dist/

- Nomor WhatsApp, email, menu, dan FAQ: `src/data/site.ts`
- Domain produksi: `site` di `astro.config.mjs`
- Warna dan gaya dasar: `src/styles/global.css`

## Deploy ke medipay.sehatdigital.id

Website ini dilayani di **https://medipay.sehatdigital.id** (hosting Hostinger, folder `domains/sehatdigital.id/public_html/medipay`).

```sh
npm run deploy       # build lalu rsync ke server
```

- Butuh kunci SSH `~/.ssh/imzack_hostinger` yang terdaftar di hPanel → SSH Access.
- `rsync --delete`: isi folder subdomain disamakan persis dengan `dist/`.
- `public/.htaccess` ikut ter-upload (HTTPS, 404, cache aset, HTML no-cache).
