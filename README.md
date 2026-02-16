
# TypeScript Fundamentals Checkpoint

Contenu:

- `src/ts-fundamentals/vehicle.ts` : Interface `Vehicle` et classe `Car` implémentant l'interface.
  - Interface `Vehicle` avec propriétés : `make` (string), `model` (string), `year` (number)
  - Méthode `start()` qui log "Car engine started"
  - Classe `Car` implémentant l'interface avec constructeur et instances
- `src/pages/TypeScriptFundamentals.tsx` : Page React affichant les infos du véhicule et un bouton pour tester la méthode `start()`

Étapes pour vérifier localement:

1. Installer les dépendances:

```bash
npm install
```

2. Lancer le serveur de développement (Vite):

```bash
npm run dev
```

3. Lancer la vérification TypeScript (sans build):

```bash
npm run type-check
```

Notes:

- L'application compile et exécute sans erreur TypeScript.
- Cliquer sur le bouton "Start Engine" exécute la méthode et affiche le message dans la console du navigateur.
- Les types sont strictement vérifiés : `make`, `model`, `year` et `start()` sont tous typés correctement.

