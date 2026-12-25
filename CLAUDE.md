# Portfolio BTS SIO

@AGENTS.md

- Next.js exporté en statique : `npm run build` écrit dans `out/`, qui est commité. En ligne sur https://huppy.cloud (FTP OVH, `/www`).
- **La version en ligne est la branche `refonte-nakula`**, pas `main` ni `refonte/sobre`. Ce dossier est le worktree `feat/bibliotheque-frizzcorp`.
- Publier seulement après l'accord de Matteo, avec sauvegarde avant envoi (`~/ftp-tools/ftp_sync.py backup`). Ne pas toucher aux autres dossiers du FTP, dont `/matteo` et `/sioporte`.
- `/www/frizzcorp` est géré par `~/frizzcorp-sync/sync.py` (cron de 05:23) : ne pas le modifier à la main.
- Avant de dire qu'un changement est terminé : skill `verify`.
- Contexte complet : `/home/matteo/brain/Projets/Portfolio BTS/Portfolio BTS.md`.
