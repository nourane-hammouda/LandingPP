# Instructions de déploiement sur GitHub Pages

## Étapes à suivre :

### 1. Créer un dépôt sur GitHub
- Allez sur [github.com](https://github.com) et créez un nouveau dépôt
- **Nom recommandé** : `Landing-page-PP` (avec des tirets, pas d'espaces)
- Choisissez **Public** (nécessaire pour GitHub Pages gratuit)
- **Ne cochez pas** "Initialize with README"

### 2. Pousser votre code sur GitHub

Dans le terminal, à la racine du projet :

```bash
# Ajouter tous les fichiers
git add .

# Faire un commit
git commit -m "Initial commit"

# Ajouter le remote GitHub (remplacez USERNAME par votre nom d'utilisateur GitHub)
git remote add origin https://github.com/USERNAME/Landing-page-PP.git

# Pousser sur GitHub
git branch -M main
git push -u origin main
```

### 3. Activer GitHub Pages

1. Allez sur votre dépôt GitHub
2. Cliquez sur **Settings** (Paramètres)
3. Dans le menu de gauche, cliquez sur **Pages**
4. Sous **Source**, sélectionnez :
   - **Source** : `GitHub Actions`
5. Sauvegardez

### 4. Déploiement automatique

Le workflow GitHub Actions se déclenchera automatiquement :
- À chaque push sur la branche `main`
- Vous pouvez aussi le déclencher manuellement dans l'onglet **Actions**

### 5. Votre site sera disponible à :

`https://USERNAME.github.io/Landing-page-PP/`

(Remplacez USERNAME par votre nom d'utilisateur GitHub)

---

## Note importante

Si vous changez le nom du dépôt GitHub, vous devrez aussi modifier le `base` dans `vite.config.ts` :

```typescript
base: process.env.GITHUB_PAGES ? '/NOUVEAU-NOM-REPO/' : '/',
```

