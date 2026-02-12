# 🎨 Portfolio - Transformation Digital

Un portfolio moderne et professionnel pour un étudiant en transformation digitale, utilisant HTML, CSS et JavaScript pure avec Material Design et des CDN.

## ✨ Caractéristiques

- **Design Moderne** : Material Design avec gradient colors et animations fluides
- **Responsive** : Entièrement adapté aux mobile, tablet et desktop
- **Dark Mode** : Toggle thème clair/sombre avec sauvegarde localStorage
- **Performance** : Aucune dépendance Node.js, utilisation de CDN
- **Interactif** : Animations, parallax, ripple effects, smooth scroll
- **SEO Friendly** : Structure HTML sémantique
- **Accessible** : Navigation au clavier, ARIA labels

## 🚀 Sections

1. **Navigation** - Menu sticky avec toggle mobile et dark mode
2. **Hero** - Présentation avec CTA animé
3. **À Propos** - Bio + stats animées
4. **Compétences** - Catégories avec tags
5. **Projets** - Grid de 4 projets avec hover effects
6. **Contact** - Formulaire + informations
7. **Footer** - Liens rapides + réseaux sociaux

## 📁 Structure

```
mon_portefolio/
├── index.html          # Structure HTML principale
├── styles.css          # Styles Material Design + responsive
├── script.js           # Interactions et animations
└── README.md           # Ce fichier
```

## 🎯 Démarrage Rapide

1. Ouvrez `index.html` dans votre navigateur
2. Le site se charge automatiquement avec les CDN
3. Aucune installation requise!

## 🔧 Personnalisation

### Modifier les couleurs
Éditez les variables CSS dans `styles.css`:
```css
:root {
    --primary-color: #6366f1;      /* Indigo */
    --secondary-color: #10b981;    /* Émeraude */
    --accent-color: #f59e0b;       /* Ambre */
}
```

### Ajouter/Modifier du contenu
- **Projets** : Dupliquez `.project-card` dans `index.html`
- **Compétences** : Dupliquez `.skill-category`
- **Informations** : Mettez à jour les détails de contact

### Ajouter des réseaux sociaux
Dans le footer, remplacez les liens `#` par vos URLs:
```html
<a href="https://linkedin.com/in/votreprofil" class="social-link">
    <span class="material-icons">link</span>
</a>
```

## 📱 Responsive Breakpoints

- **Desktop** : 1200px+
- **Tablet** : 768px - 1199px
- **Mobile** : < 768px
- **Small Mobile** : < 480px

## 🎨 CDN Utilisés

- **Material Icons** : Google Fonts Icons
- **Material Components Web** : Material Design Components
- **Fonts** : Google Fonts (Roboto + Poppins)

## ⌨️ Keyboard Navigation

- `Tab` : Navigation entre les éléments
- `Escape` : Fermer le menu mobile
- `#section` : Navigation directe aux sections

## 🌙 Dark Mode

Le thème se sauvegarde automatiquement dans localStorage. Cliquez sur l'icône moon/sun dans la navbar pour basculer.

## 📞 Contact

À personnaliser dans la section contact:
- Email
- Téléphone
- Localisation

## 🔗 Liens Utiles

- [Material Design Guidelines](https://material.io/design)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Can I Use](https://caniuse.com/) - Compatibilité navigateur

## 💡 Astuces

1. **Ajouter des images** : Remplacez les icônes par `<img src="photo.jpg">`
2. **Animations** : Modifiez les durées dans `script.js`
3. **Formulaire** : Intégrez EmailJS ou Formspree pour envoyer les messages
4. **Analytics** : Ajoutez Google Analytics dans le `<head>`

## 📄 Licence

Libre d'utilisation pour votre portfolio personnel.

---

**Version** : 1.0  
**Créé** : Février 2026  
**Inspiré par** : Material Design + Modern Web Practices
