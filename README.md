# HandiAccès — mini-site accessible

Mini-site statique réalisé dans le cadre du projet d’accessibilité numérique HandiAccès.

## Membres du binôme

- Avidan Benguigui
- Bastien Jamet

## Pages

- `index.html` : accueil, présentation des missions et valeurs.
- `services.html` : prestations et FAQ sous forme d’accordéons accessibles.
- `contact.html` : formulaire de contact avec validation accessible côté client.

Le site contient également les mentions légales, la politique de confidentialité et la déclaration d’accessibilité.

## Installation

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/bastosjt/projet-mini-site-accessible.git
   ```

2. Se placer dans le dossier :

   ```bash
   cd projet-mini-site-accessible
   ```

3. Ouvrir `index.html` dans un navigateur.

Pour éviter les restrictions éventuelles liées à l’ouverture directe des fichiers, il est aussi possible de lancer un serveur local :

```bash
python3 -m http.server 8000
```

Le site est alors disponible à l’adresse `http://localhost:8000`.

## Tests

Les tests JavaScript utilisent le module de test intégré à Node.js, sans dépendance :

```bash
node --test tests/contact-form.test.js
```

## Fonctionnalités d’accessibilité

- Structure HTML sémantique et hiérarchie de titres logique.
- Liens d’évitement vers le contenu principal et la navigation.
- Focus clavier visible.
- Accordéons utilisant des boutons natifs, `aria-expanded` et `aria-controls`.
- Images décoratives masquées avec `alt=""` et `aria-hidden="true"`.
- Formulaire avec labels associés, champs obligatoires annoncés et attributs ARIA.
- Erreurs affichées à proximité des champs et regroupées dans un résumé annoncé.
- Déplacement du focus vers le résumé d’erreurs ou la confirmation.
- Mise en page responsive compatible avec le zoom à 200 %.

Les contrastes ont été contrôlés et validés avec l’extension WAVE.
