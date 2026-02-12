# 📋 Guide de Personnalisation - Portfolio

## 🎯 À Faire en Priorité

### 1. Informations Personnelles
Éditez `index.html` et remplacez:
- `votre.email@example.com` → votre adresse email
- `Votre Ville, Pays` → votre localisation
- `+216 XX XXX XXX` → votre téléphone
- Texte "À Propos" → votre bio personnelle

### 2. Vos Projets Réels
Dans la section `<section id="projets">`:
- Changez les titres et descriptions
- Remplacez les icônes par vos images
- Mettez à jour les tags techniques
- Ajoutez les liens vers vos projets GitHub/démo

### 3. Vos Compétences
Modifiez les 4 catégories de compétences:
- Changez les domaines selon votre expertise
- Adaptez les tags à votre profil

### 4. Réseaux Sociaux
Dans le footer, remplacez les liens `#`:
```html
<!-- Avant -->
<a href="#" class="social-link"><span class="material-icons">link</span></a>

<!-- Après -->
<a href="https://linkedin.com/in/votreprofil" class="social-link">
    <span class="material-icons">linkedin</span>
</a>
```

## 🎨 Personnaliser le Design

### Couleurs Principales
Éditez `styles.css` - variables CSS:
```css
--primary-color: #6366f1;        /* Couleur principale */
--secondary-color: #10b981;      /* Couleur secondaire */
--accent-color: #f59e0b;         /* Accent */
```

### Exemples de Palettes:
- **Tech Moderne** : #6366f1 (Indigo) + #10b981 (Vert)
- **Professionnel** : #1e40af (Bleu) + #7c3aed (Violet)
- **Startup** : #ec4899 (Rose) + #f59e0b (Or)
- **Minimaliste** : #1f2937 (Gris foncé) + #3b82f6 (Bleu)

### Police d'Écriture
Changez dans la section `<head>` de `index.html`:
```html
<!-- Actuellement -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">

<!-- Autres options -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
```

## 🖼️ Ajouter des Images

### Avatar dans Hero
Remplacez dans `index.html`:
```html
<!-- Avant -->
<div class="avatar-circle">
    <span class="material-icons large-icon">person</span>
</div>

<!-- Après -->
<div class="avatar-circle">
    <img src="votre-photo.jpg" alt="Votre nom" style="width:100%; height:100%; object-fit: cover; border-radius: 50%;">
</div>
```

### Images de Projets
```html
<!-- Avant -->
<div class="project-image">
    <span class="material-icons">analytics</span>
</div>

<!-- Après -->
<div class="project-image">
    <img src="project-1.jpg" alt="Projet" style="width:100%; height:100%; object-fit: cover;">
</div>
```

## ⚡ Améliorations Futures

### 1. Intégrer un Service de Contact
Utilisez **EmailJS** ou **Formspree**:

**EmailJS:**
```javascript
// Ajouter dans script.js
emailjs.init("YOUR_PUBLIC_KEY");

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    emailjs.sendForm('service_id', 'template_id', this)
        .then(() => alert('Message envoyé!'))
        .catch(() => alert('Erreur d\'envoi'));
});
```

### 2. Ajouter Google Analytics
```html
<!-- Dans le <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_ID');
</script>
```

### 3. Blog/Articles
Créez une nouvelle section avec un `<section id="blog">` et une liste d'articles.

### 4. Animations Personnalisées
Ajoutez dans `styles.css`:
```css
@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-100px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
```

## 🔍 SEO Optimization

### Meta Tags
Éditez dans `<head>`:
```html
<meta name="description" content="Portfolio professionnel en transformation digitale">
<meta name="keywords" content="transformation digitale, innovation, développement web">
<meta name="author" content="Votre Nom">

<!-- Open Graph pour les réseaux sociaux -->
<meta property="og:title" content="Portfolio - Transformation Digital">
<meta property="og:description" content="Découvrez mon portfolio">
<meta property="og:image" content="preview-image.jpg">
```

### Favicon
```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
```

## 🚀 Déploiement

### Options Gratuites:
1. **GitHub Pages** : Push votre code sur GitHub, activez Pages
2. **Netlify** : Drag & drop votre dossier
3. **Vercel** : Connectez votre repo GitHub
4. **Firebase Hosting** : Configuration facile
5. **Hostinger/Bluehost** : Hébergement payant classique

### Déployer sur GitHub Pages:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/votreusername/portfolio.git
git push -u origin main
```

Puis activez Pages dans les paramètres du repo.

## 📱 Tester la Réactivité

- **Mobile** : Ouvrez avec DevTools (F12) → Responsive design mode
- **Lighthouse** : Chrome DevTools → Lighthouse pour audit performance
- **Wave** : WebAIM extension pour accessibilité

## ✅ Checklist Finale

- [ ] Informations personnelles mises à jour
- [ ] Projets réels ajoutés
- [ ] Photos/images intégrées
- [ ] Réseaux sociaux liés
- [ ] Couleurs adaptées
- [ ] Testé sur mobile
- [ ] Formulaire de contact fonctionnel
- [ ] Domaine personnalisé (optionnel)
- [ ] Déployé en ligne

## 💡 Inspiration

Consultez ces portfolios de transformateurs digitaux:
- https://www.behance.net/ (UI/Design)
- https://dribbble.com/ (Portfolio design)
- GitHub : Cherchez "digital transformation portfolio"

---

**Besoin d'aide?** Consultez la documentation officielle des CDN ou contactez la communauté!
