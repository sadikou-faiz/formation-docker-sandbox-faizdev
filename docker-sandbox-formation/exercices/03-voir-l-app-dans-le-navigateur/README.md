# Exercice 03 - Voir l'app dans son navigateur

## 1. Avant : l'app est enfermée

Demandez à Claude :

```
Lance npm run dev et laisse-le tourner.
```

Ouvrez `http://localhost:8080` : rien ne s'affiche.

## 2. Après : on publie le port

Dans un deuxième terminal (`PC:SANDBOX`) :

```bash
sbx port publish todo 8080:5173
```

Rechargez `http://localhost:8080` : la to-do list s'affiche.

## 3. Modifier l'app en direct

Demandez à Claude :

```
Change la couleur du bouton Ajouter.
```

La page se met à jour.

## 4. Fermer puis rouvrir le port

```bash
sbx port ls todo
sbx port unpublish todo 8080:5173
sbx port publish todo 8080:5173
```

> Pour publier dès la création : `sbx run --name todo --publish 8080:5173 claude .`

Passez à [l'exercice 04](../04-tentatives-d-evasion/README.md)
