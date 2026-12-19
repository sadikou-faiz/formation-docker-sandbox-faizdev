# Formation Docker Sandbox

Enfermez un agent IA (Claude Code) dans une sandbox Docker et laissez-le coder seul, sans risque pour votre PC.

## Les exercices

1. [Installer sbx](docker-sandbox-formation/exercices/01-installer-sbx/README.md)
2. [Enfermer Claude](docker-sandbox-formation/exercices/02-enfermer-claude/README.md)
3. [Voir l'app dans son navigateur](docker-sandbox-formation/exercices/03-voir-l-app-dans-le-navigateur/README.md)
4. [Tentatives d'évasion](docker-sandbox-formation/exercices/04-tentatives-d-evasion/README.md)

## Le projet

```
docker-sandbox-formation/
├── exercices/
├── faux-secrets.txt   ← fichier piège, en dehors de la sandbox
└── todo-app/          ← le seul dossier que Claude peut voir
```

Documentation officielle : https://docs.docker.com/sandboxes/get-started/
