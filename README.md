# notificationsService

Ce service permet d’envoyer des notifications sur ton téléphone via Pushbullet, sans application mobile dédiée.

## Prérequis
- Node.js installé
- Un compte Pushbullet et l’application sur ton téléphone
- Un access token Pushbullet pour chaque destinataire (stocké dans `.env`)

## Installation

1. Installe les dépendances :
  ```bash
  npm install express axios dotenv
  ```
2. Remplis le fichier `.env` à la racine du projet avec tes tokens Pushbullet :
  ```env
  RUNA_TOKEN=ton_token_pushbullet
  YY_TOKEN=autre_token
  ```
3. Le mapping dans `src/userkeys.js` lit automatiquement les tokens depuis `.env`.

## Lancement du serveur

```bash
npm run start
```

## Utilisation

Pour envoyer une notification, utilise la commande suivante :

```bash
curl -X POST http://localhost:3000/notify \
  -H "Content-Type: application/json" \
  -d '{"names": ["Runa"], "message": "Ceci est un test", "title": "Titre personnalisé"}'
```

- Remplace `Runa` par le nom défini dans le mapping du fichier `src/userkeys.js`.
- Modifie le message et le titre selon tes besoins.
- Le champ `title` est optionnel, le titre par défaut est "Notification".

## Personnalisation

Pour ajouter un destinataire, ajoute une variable dans `.env` (ex : `NOM_TOKEN=...`) et dans le mapping de `src/userkeys.js` :
```js
module.exports = {
  "NOM": process.env.NOM_TOKEN,
  // ...
};
```

---

Pour toute question, consulte la documentation Pushbullet : https://docs.pushbullet.com/
