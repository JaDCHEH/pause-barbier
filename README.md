# Pause Barbier — site de démonstration

Next.js (App Router) demo site for the Pause Barbier barbershop. Client-side navigation between routes:

| Route | Page |
| --- | --- |
| `/` | Landing: full-screen salon photo, logo, Menu / Réserver |
| `/menu` | Full-screen navigation menu |
| `/services` | Services and prices |
| `/notre-art` | About the shop |
| `/lookbook` | Photo gallery |
| `/reserver` | Booking preview (visual only, sends nothing) |
| `/contact` | Address, hours, contact |

All business details (address, phone, hours, prices) are placeholders in `src/lib/site.ts`.

```bash
npm install
npm run dev   # http://localhost:3000
```
