# Exercice 01 - Installer sbx

## Prérequis

- Un compte Docker.
- Windows 11, macOS 14+ (puce Apple) ou Ubuntu 24.04+.

## 1. Installer sbx

### Windows

Dans un PowerShell administrateur, puis redémarrez si demandé :

```powershell
Enable-WindowsOptionalFeature -Online -FeatureName HypervisorPlatform -All
```

Dans un PowerShell normal :

```powershell
winget install -h Docker.sbx
```

### macOS

```bash
brew trust docker/tap
brew install docker/tap/sbx
```

### Linux (Ubuntu)

```bash
lsmod | grep kvm   # kvm doit apparaître
sudo usermod -aG kvm $USER && newgrp kvm
curl -fsSL https://get.docker.com | sudo REPO_ONLY=1 sh
sudo apt install docker-sbx
```

## 2. Vérifier l'installation

```bash
sbx --version
```

> `sbx` n'est pas reconnu ? Fermez complètement VS Code, puis rouvrez-le.

## 3. Se connecter à son compte Docker

```bash
sbx login
```

## 4. Créer sa première sandbox

Créez une sandbox avec un shell dedans, puis entrez dedans :

```bash
sbx create --name decouverte shell
sbx run --name decouverte
```

Dans la sandbox, regardez autour de vous, puis sortez :

```bash
whoami && ls /
exit
```

## 5. Supprimer la sandbox

```bash
sbx ls
sbx stop decouverte
sbx rm decouverte
```

Passez à [l'exercice 02](../02-enfermer-claude/README.md)
