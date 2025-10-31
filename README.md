# SocialHub - Gestion Multi-R?seaux Sociaux

Interface unique pour g?rer les publications sur 13 r?seaux sociaux diff?rents.

## ?? D?marrage rapide

### Installation des d?pendances

```bash
npm install
```

### Lancer le serveur de d?veloppement

```bash
npm run dev
```

Le serveur sera disponible sur `http://localhost:5173`

### Build de production

```bash
npm run build
```

### Pr?visualisation du build

```bash
npm run preview
```

## ?? R?seaux sociaux support?s

1. Facebook
2. Instagram
3. Twitter / X
4. YouTube
5. LinkedIn
6. TikTok
7. WhatsApp
8. Telegram
9. Snapchat
10. Pinterest
11. Reddit
12. Google Business
13. Bluesky

## ??? Technologies utilis?es

- **React 19** avec TypeScript
- **Tailwind CSS** via CDN
- **Framer Motion** pour les animations
- **Recharts** pour les graphiques
- **Lucide React** pour les ic?nes
- **Vite** comme bundler

## ? Fonctionnalit?s

- Dashboard avec statistiques en temps r?el
- Gestion de 13 plateformes de r?seaux sociaux
- Graphiques d'engagement interactifs
- Activit? r?cente en temps r?el
- Interface responsive et mobile-first
- Animations fluides et modernes
- Design moderne inspir? des meilleurs sites web

## ?? Structure du projet

```
src/
??? components/       # Composants r?utilisables
?   ??? Header.tsx
?   ??? Footer.tsx
?   ??? StatCard.tsx
?   ??? SocialNetworkCard.tsx
?   ??? EngagementChart.tsx
?   ??? RecentActivity.tsx
??? pages/           # Pages de l'application
?   ??? Dashboard.tsx
??? App.tsx          # Composant principal
??? main.tsx         # Point d'entr?e
??? index.css        # Styles globaux
```

## ?? Palette de couleurs

- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Deep Purple)
- Accent: Gradient from Purple to Pink
- Background: Gradient Purple to Pink

## ?? Responsivit?

L'application est enti?rement responsive et optimis?e pour :
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)
