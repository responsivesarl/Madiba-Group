# Madiba Group SARL — Site Web

Site vitrine et console d'administration pour **Madiba Group SARL**, entreprise camerounaise de promotion immobilière basée à Douala.

## Stack technique

| Technologie | Version | Usage |
|---|---|---|
| Next.js | 14 (App Router) | Framework React |
| TypeScript | 5 | Typage statique |
| Tailwind CSS | 3 | Styles |
| Supabase | ^2 | Base de données + Auth + Storage |
| Lucide React | — | Icônes |
| React Hot Toast | — | Notifications |

---

## Démarrage rapide

### 1. Prérequis

- Node.js ≥ 18
- Un projet Supabase (gratuit sur [supabase.com](https://supabase.com))

### 2. Installation

```bash
git clone <repo>
cd madiba-group
npm install
```

### 3. Variables d'environnement

Créez `.env.local` à la racine :

```env
# Supabase (obligatoire)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhb...
SUPABASE_SERVICE_ROLE_KEY=eyJhb...

# WhatsApp (optionnel — par défaut 237650606478)
NEXT_PUBLIC_WHATSAPP=237XXXXXXXXX

# Google Analytics (optionnel)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Resend — email notifications (optionnel)
# Installer le package : npm install resend
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx

# URL de production (pour les métadonnées OG)
NEXT_PUBLIC_SITE_URL=https://madiba-group.com
```

### 4. Base de données Supabase

Exécutez les migrations SQL suivantes dans **SQL Editor** → **New query** :

```sql
-- Projets
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short_description text,
  description text,
  location text,
  city text default 'Douala',
  status text default 'en_cours',
  progress_percent int default 0,
  surface_totale numeric,
  nombre_logements int,
  prix_a_partir numeric,
  cover_image text,
  images text[],
  brochure_url text,
  google_maps_url text,
  lat numeric,
  lng numeric,
  featured boolean default false,
  order_index int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Biens immobiliers
create table properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  type text not null,
  statut text default 'disponible',
  prix numeric,
  surface numeric,
  quartier text,
  ville text default 'Douala',
  description text,
  caracteristiques jsonb,
  images text[],
  cover_image text,
  project_id uuid references projects(id),
  featured boolean default false,
  order_index int default 0,
  created_at timestamptz default now()
);

-- Articles / Actualites
create table articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text,
  excerpt text,
  content text,
  cover_image text,
  author text,
  published boolean default false,
  published_at timestamptz,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Leads / Contacts
create table leads (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  nom text not null,
  prenom text,
  telephone text not null,
  email text,
  objet text,
  message text,
  property_id uuid references properties(id),
  project_id uuid references projects(id),
  service_interesse text,
  statut text default 'nouveau',
  source text default 'website',
  notes text,
  created_at timestamptz default now()
);

-- Parametres du site
create table site_settings (
  id int primary key default 1,
  company_name text,
  company_tagline text,
  whatsapp text,
  email text,
  phone_1 text,
  phone_2 text,
  address text,
  facebook_url text,
  instagram_url text,
  linkedin_url text,
  updated_at timestamptz default now()
);

insert into site_settings (id, company_name) values (1, 'Madiba Group SARL')
  on conflict (id) do nothing;
```

### 5. Storage Supabase

Dans **Storage** → **New bucket** :
- Nom : `madiba-media`
- Public : activé (accès public en lecture)

### 6. Auth Supabase (admin)

Dans **Authentication** → **Users** → **Add user** :
- Email : `admin@madiba-group.com`
- Mot de passe : (choisissez un mot de passe fort)

### 7. Lancer en développement

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

---

## Console d'administration

Accessible via `/admin` (redirige vers `/admin/dashboard`). Protégée par authentification Supabase.

| Route | Description |
|---|---|
| `/admin/login` | Connexion |
| `/admin/dashboard` | KPIs : leads du jour/semaine, projets actifs, biens disponibles |
| `/admin/projets` | CRUD complet des projets (avec upload d'images) |
| `/admin/biens` | CRUD complet des biens immobiliers |
| `/admin/actualites` | CRUD des articles / actualites |
| `/admin/leads` | Gestion des leads (statut, notes, export CSV) |
| `/admin/settings` | Parametres du site |

---

## Structure du projet

```
madiba-group/
app/
  layout.tsx              -- Root layout (SEO global, GA, JSON-LD)
  not-found.tsx           -- Page 404 globale
  error.tsx               -- Boundary d'erreur globale
  robots.ts               -- robots.txt
  sitemap.ts              -- sitemap.xml dynamique
  (site)/                 -- Pages publiques (Header + Footer)
    layout.tsx
    a-propos/
    actualites/
    contact/
    opportunites/
    projets/
    services/
  (admin)/admin/          -- Console d'administration
    login/
    (protected)/          -- Protege par middleware
      dashboard/
      projets/
      biens/
      actualites/
      leads/
      settings/
components/
  layout/                 -- Header, Footer
  sections/               -- Sections homepage
  ui/                     -- Composants reutilisables
lib/
  supabase.ts             -- Clients Supabase (server-side uniquement)
  supabase-browser.ts     -- Client Supabase (client-side)
  types.ts                -- Types TypeScript
  utils.ts                -- Utilitaires
middleware.ts             -- Protection routes /admin/*
next.config.mjs
vercel.json               -- Config deploiement + headers securite
tailwind.config.ts
```

---

## Deploiement sur Vercel

```bash
npm i -g vercel
vercel --prod
```

Ou connecter le repo GitHub a [vercel.com](https://vercel.com) et configurer les variables d'environnement dans les settings du projet.

La region est configuree sur `cdg1` (Paris) dans `vercel.json` pour une latence minimale depuis l'Afrique centrale.

---

## Email optionnel (Resend)

Pour activer les notifications email lors des soumissions de formulaire :

```bash
npm install resend
```

Puis ajouter dans `.env.local` :
```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
```

Configurer le domaine d'envoi dans [resend.com](https://resend.com) et mettre a jour le `from:` dans `app/api/contact/route.ts`.

---

## Images a remplacer

Fichiers dans `/public/` a remplacer avant la mise en production :
- `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` — Slider homepage (1920x1080)
- `og-image.jpg` — Image OpenGraph (1200x630)
- `logo.png` — Logo Madiba Group
- `apple-touch-icon.png` — Icone iOS (180x180)
- `favicon-16x16.png` — Favicon 16px

Pour les projets et biens, les images sont gerees via Supabase Storage (`madiba-media` bucket).
