---
name: verify
description: Vérifier une modification du portfolio BTS SIO (Next.js statique) avant de la dire terminée, de la commiter ou de la publier sur huppy.cloud.
---

# Vérifier le portfolio BTS

```sh
npm run build                                              # réécrit out/, qui est commité ; demande le réseau
npx tsc --noEmit                                           # après le build, qui génère des types
node ~/.claude/skills/verify-web/controle.cjs out /
git status --short | head                                  # seuls les fichiers voulus ont changé
```

- `git status` avant le build : `out/` peut déjà contenir du travail non commité. Ne pas l'écraser sans le dire.
- Ouvrir les PDF et les liens de procédures touchés par le changement.
- Après une publication : `LARGEURS=390,1280 node ~/.claude/skills/verify-web/controle.cjs https://huppy.cloud /`
- `out/` commité est incomplet (fichiers de `_next/static` jamais ajoutés) : contrôler un `out/` fraîchement construit.
