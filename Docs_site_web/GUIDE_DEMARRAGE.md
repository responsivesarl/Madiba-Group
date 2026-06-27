# ✅ GUIDE DE DÉMARRAGE RAPIDE — Madiba Group SARL
> Checklist complète pour lancer le projet en 30 minutes

---

## ÉTAPE 1 : Créer les comptes (15 min)

### 1.1 Vercel (hébergement gratuit)
- [ ] Aller sur https://vercel.com
- [ ] Cliquer "Sign Up" → Continuer avec GitHub
- [ ] Créer un compte GitHub si nécessaire
- [ ] Vercel sera lié automatiquement à votre GitHub

### 1.2 Supabase (base de données gratuite)
- [ ] Aller sur https://supabase.com
- [ ] Cliquer "Start your project"
- [ ] Créer un compte (email ou GitHub)
- [ ] Créer un nouveau projet :
  - Name: `madiba-group`
  - Password: (choisir un mot de passe fort — le noter !)
  - Region: **West EU (Ireland)** — le plus proche du Cameroun
- [ ] Attendre 2 minutes que le projet démarre
- [ ] Aller dans Project Settings > API
- [ ] **Copier** :
  - `Project URL` → votre NEXT_PUBLIC_SUPABASE_URL
  - `anon public` key → votre NEXT_PUBLIC_SUPABASE_ANON_KEY
  - `service_role` key → votre SUPABASE_SERVICE_ROLE_KEY

### 1.3 Initialiser la base de données
- [ ] Dans Supabase, aller dans SQL Editor
- [ ] Copier tout le contenu de `SUPABASE_SCHEMA.sql`
- [ ] Coller et cliquer "Run"
- [ ] Vérifier que toutes les tables ont été créées dans Table Editor

### 1.4 Créer le compte administrateur Supabase
- [ ] Aller dans Authentication > Users
- [ ] Cliquer "Add User"
- [ ] Email : votre email admin (ex: admin@madiba-group.com)
- [ ] Password : mot de passe fort
- [ ] Ce sera les identifiants pour accéder à /admin

---

## ÉTAPE 2 : Lancer Claude Code (5 min)

### 2.1 Ouvrir Claude Code
```bash
# Option A : Terminal (si Claude Code CLI installé)
claude

# Option B : VS Code extension
# Ouvrir VS Code → Extensions → Claude Code

# Option C : claude.ai desktop app
# Ouvrir l'onglet "Code"
```

### 2.2 Créer un dossier de travail
```bash
mkdir madiba-group-website
cd madiba-group-website
```

### 2.3 Copier les prompts
- Ouvrir le fichier `PROMPTS_CLAUDE_CODE.md`
- Copier-coller les prompts UN PAR UN dans Claude Code
- Attendre la fin de chaque prompt avant le suivant
- **Ordre impératif** : Prompt 0 → 1 → 2 → 3 → 4 → ... → 13

---

## ÉTAPE 3 : Remplir les variables d'environnement

Après le Prompt 0, éditer le fichier `.env.local` :

```env
# Supabase (depuis Project Settings > API)
NEXT_PUBLIC_SUPABASE_URL=https://XXXXXXXXXX.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Site
NEXT_PUBLIC_SITE_URL=https://madiba-group.vercel.app
NEXT_PUBLIC_WHATSAPP=237650606478

# Email (Resend.com - optionnel, gratuit 100 emails/jour)
# RESEND_API_KEY=re_xxxxx
# ADMIN_EMAIL=contact@madiba-group.com

# Google Maps (optionnel - gratuit avec $200 de crédit)
# NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIza...
```

---

## ÉTAPE 4 : Déployer sur Vercel

### 4.1 Pousser sur GitHub (depuis Claude Code)
```bash
git init
git add .
git commit -m "feat: site Madiba Group SARL"

# Créer un repo sur github.com (new repository "madiba-group")
# Puis :
git remote add origin https://github.com/VOTRE-USER/madiba-group.git
git push -u origin main
```

### 4.2 Connecter à Vercel
- [ ] Aller sur https://vercel.com/new
- [ ] Sélectionner votre repo `madiba-group`
- [ ] Cliquer "Configure Project"
- [ ] **Ajouter les variables d'environnement** (coller les mêmes que .env.local)
- [ ] Cliquer "Deploy"
- [ ] Attendre 2-3 minutes
- [ ] 🎉 Votre site est en ligne !

### 4.3 URL de votre site
Vercel génère automatiquement : `https://madiba-group.vercel.app`

---

## ÉTAPE 5 : Ajouter du contenu via l'admin

### Accéder à l'administration
```
URL : https://madiba-group.vercel.app/admin/login
Email : [email créé à l'étape 1.4]
Mot de passe : [mot de passe de l'étape 1.4]
```

### Ordre de saisie recommandé :
1. **Paramètres** → Vérifier/mettre à jour les infos de l'entreprise
2. **Équipe** → Ajouter les membres de l'équipe dirigeante
3. **Projets** → Ajouter vos projets immobiliers avec photos
4. **Biens** → Ajouter le catalogue des opportunités immobilières
5. **Témoignages** → Ajouter les avis clients
6. **Actualités** → Publier vos premiers articles

---

## BUDGET & COÛTS

| Poste | Service | Coût mensuel |
|-------|---------|-------------|
| Hébergement | Vercel (Hobby) | **GRATUIT** |
| Base de données | Supabase (Free) | **GRATUIT** |
| Stockage fichiers | Supabase Storage (1GB) | **GRATUIT** |
| Analytics | Google Analytics | **GRATUIT** |
| Emails | Resend (100/jour) | **GRATUIT** |
| Google Maps | 200$/mois de crédit | **GRATUIT** |
| SSL/HTTPS | Inclus Vercel | **GRATUIT** |
| **Domaine custom** | .com (~10$/an) | **~6.000 FCFA/an** |
| **Total** | | **~6.000 FCFA/an** |

---

## QUESTIONS FRÉQUENTES

**Q: Peut-on avoir un nom de domaine camerounais (.cm) ?**
R: Oui ! Les domaines .cm coûtent environ 20.000 FCFA/an sur des registrars comme Africa Online Cameroun. Ou optez pour un .com international sur Namecheap (~5.000 FCFA/an).

**Q: Comment uploader des photos pour les projets ?**
R: Via la console d'administration → Projets → Nouveau/Éditer → Zone upload. Les photos sont stockées dans Supabase Storage gratuitement jusqu'à 1GB.

**Q: Peut-on brancher un email professionnel ?**
R: Oui, via Zoho Mail (gratuit pour 1 utilisateur) ou Google Workspace (6$/mois). Configurez ensuite le champ `ADMIN_EMAIL` dans les variables.

**Q: Le site est-il indexé sur Google ?**
R: Oui automatiquement. Mais pour accélérer l'indexation, soumettez votre sitemap (madiba-group.vercel.app/sitemap.xml) sur Google Search Console (gratuit).

**Q: Peut-on modifier le design après déploiement ?**
R: Oui, chaque push sur GitHub redéploie automatiquement sur Vercel en ~2 minutes.

---

## SUPPORT

Pour toute question technique sur le code, vous pouvez :
1. Ouvrir Claude Code et décrire le problème
2. Joindre les fichiers concernés
3. Demander une correction ou modification spécifique

*Note: Cette documentation a été préparée sur la base du cahier des charges Madiba Group SARL (RCCM: RC/DLN/2023/B/)*
