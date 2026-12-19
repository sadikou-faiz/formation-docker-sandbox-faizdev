# Exercice 02 - Enfermer Claude

## 1. Lancer Claude dans une sandbox

```bash
cd docker-sandbox-formation/todo-app
sbx run --name todo claude .
```

## 2. Se connecter à Claude

Dans Claude, tapez :

```
/login
```

> Avec une clé API : lancez `sbx secret set anthropic` avant l'étape 1.

## 3. Lui demander de coder

Demandez à Claude :

```
Ajoute des filtres "Toutes / À faire / Faites" sous la liste.
```

## 4. Voir le résultat

Ouvrez `todo-app/src/App.jsx` sur votre PC : les modifications sont déjà là.

Passez à [l'exercice 03](../03-voir-l-app-dans-le-navigateur/README.md)
