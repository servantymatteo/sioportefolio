# Aide épreuve E6 – PRIZZCORP

Un site unique pour retrouver les procédures de chaque service de l'infrastructure, avec des pas-à-pas à suivre dans l'ordre.

Important : les menus et intitulés décrits ici sont donnés à titre indicatif. Ils peuvent changer selon la version du logiciel. Valide chaque procédure sur ton lab avant l'épreuve, et suis en priorité les consignes du sujet.

### Schéma de l'infrastructure

- Un hôte Proxmox VE héberge les serveurs (VLAN 25) et une VM Hyper-V (SRV-HYPERV) qui héberge la DMZ.

- Un pare-feu pfSense relie WAN, DMZ et le trunk 802.1Q vers le switch Planet.

- Le switch Planet distribue les VLAN 25 (serveurs), 35 (utilisateurs), 45 (invités) et administration.

- Les services : AD1/Exchange, AD2, GLPI, Zabbix, Artica, XiVO, FOG, UniFi Controller (VLAN 25) et WEB1, WEB2, Zevenet (DMZ).

VLAN 25Serveurs
192.168.25.0/24

VLAN 35Utilisateurs
192.168.35.0/24

VLAN 45Invités (Wi-Fi)
192.168.45.0/24

AdminAdministration
10.1.5.0/29

DMZWEB1, WEB2, Zevenet
192.168.55.0/29

## Plan d'adressage

Reprend les adresses du schéma. Vérifie-les sur ta maquette avant de configurer quoi que ce soit.

 | Équipement | Adresse | Réseau / rôle

 | pfSense WAN (ETH1) | 192.168.100.x (DHCP) | Accès Internet

 | pfSense LAN admin | 10.1.5.1/29 | Administration

 | pfSense DMZ (ETH0) | 192.168.55.1/29 | Passerelle de la DMZ

 | AD1 / Exchange | 192.168.25.1 | Serveurs

 | AD2 | 192.168.25.2 | Serveurs

 | GLPI | 192.168.25.3 | Serveurs

 | Zabbix | 192.168.25.4 | Serveurs

 | Artica | 192.168.25.5 | Serveurs

 | XiVO | 192.168.25.6 | Serveurs

 | UniFi Controller | 192.168.25.7 | Serveurs

 | FOG | 192.168.25.8 | Serveurs

 | SRV-HYPERV (vNIC) | 192.168.55.3/29 | DMZ

 | WEB1 | 192.168.55.4 | DMZ

 | WEB2 | 192.168.55.5 | DMZ

 | Zevenet | 192.168.55.6 | DMZ

## Checklist le jour J

Coche au fur et à mesure. L'état est gardé dans ton navigateur.

     Vérifier l'adresse IP de ton poste et ta connexion au réseau d'administration (10.1.5.x).
     Tester l'accès aux interfaces : pfSense, Planet, Zabbix, Artica, XiVO, FOG, Zevenet.
     Lire le sujet en entier et lister chaque attendu (service, action, preuve à fournir).
     Faire les captures d'écran demandées au fur et à mesure, pas à la fin.
     Tester chaque configuration avec un poste client (ping, navigateur, appel, déploiement).
     Sauvegarder la configuration des équipements réseau (pfSense, Planet) avant de finir.
     Noter les identifiants et adresses utilisés dans le compte rendu.

## GPO (Active Directory)

Les GPO sont les réglages imposés aux postes et utilisateurs du domaine. Crée toujours la GPO, puis lie-la à une OU de test avant la production.

### Méthode en 5 étapes

- Ouvre la console : gpmc.msc (sur AD1 ou AD2).

- Crée une GPO dans « Objets de stratégie de groupe » (clic droit > Nouveau), avec un nom explicite.

- Modifie-la et va au chemin indiqué par le sujet ou le catalogue.

- Lie-la à l'OU concernée, puis vérifie sur un poste de l'OU avec gpupdate /force et gpresult /r.

- Documente : nom de la GPO, OU, réglage, preuve (capture).

### Les basiques

Fond d'écran
Utilisateur > Modèles d'administration > Bureau > Bureau > Papier peint du Bureau

Bloquer le Panneau de configuration
Utilisateur > Modèles d'administration > Panneau de configuration > Interdire l'accès…

Bloquer les clés USB
Ordinateur > Modèles d'administration > Système > Accès au stockage amovible

Mot de passe minimum
Ordinateur > Paramètres de sécurité > Stratégies de compte > Stratégie de mot de passe

Mappage d'un lecteur
Utilisateur > Préférences > Paramètres Windows > Mappages de lecteurs

Déploiement d'un MSI
Ordinateur > Stratégies > Paramètres du logiciel > Installation de logiciels

Pour la liste complète des 3 620 paramètres avec leur pas-à-pas, utilise le catalogue GPO.

## pfSense (pare-feu, DHCP, VLAN, NAT)

Le pare-feu sépare WAN, DMZ et le trunk vers le switch. Les règles se lisent de haut en bas : la première règle qui correspond s'applique.

### 1. Se connecter

- Interface web sur l'adresse LAN admin, par exemple https://10.1.5.1, depuis le VLAN administration.

- Utilise les identifiants fournis, et change le mot de passe par défaut si le sujet le demande.

### 2. Créer les VLAN sur le trunk (ETH2)

- Menu Interfaces > Assignments > VLANs, puis Add.

- Parent interface : ETH2. VLAN tag : 25, puis répète pour 35 et 45.

- Ajoute ensuite chaque VLAN comme interface (menu Assignments, « Add ») et active-la.

- Pour chaque interface : Enable, puis IP statique avec le masque (ex. /24 pour VLAN 25).

L'adresse de passerelle de chaque VLAN doit suivre ta maquette. Ne l'attribue pas à un serveur déjà présent dans le plan d'adressage.

### 3. DHCP par VLAN (pour VLAN 35 et 45)

- Menu Services > DHCP Server, onglet de l'interface VLAN voulue.

- Coche Enable, puis plage (ex. 192.168.35.100 à .200), passerelle et serveurs DNS.

- Pour l'amorçage réseau d'FOG (section FOG), renseigne aussi Next server et Default BIOS file name dans la section « Network booting ».

### 4. Règles de pare-feu

- Menu Firewall > Rules, sélectionne l'interface source (ex. VLAN 35).

- Add : Action (Pass ou Block), Source (le réseau), Destination (le service), Port (ex. 53 pour DNS, 443 pour HTTPS).

- Place les règles de blocage avant les règles de passage générales, puis clique sur Save puis Apply Changes.

Exemple : autoriser les utilisateurs (VLAN 35) vers Internet en HTTP et HTTPS, et bloquer le reste vers les serveurs. Commence par la règle de blocage, puis ajoute les exceptions au-dessus.

### 5. NAT (redirection de port)

- Menu Firewall > NAT > Port Forward, puis Add.

- Interface WAN, protocole TCP, port de destination (ex. 80 ou 443).

- Adresse cible : le service en DMZ (ex. Zevenet 192.168.55.6), puis Save et Apply.

- Ajoute la règle de pare-feu associée si pfSense ne la crée pas automatiquement.

### 6. Tester

Menu Diagnostics > Ping ou Diagnostics > Traceroute pour valider la route et les réponses.

## Switch Planet GS-4210-8T2S (VLAN)

Le switch relie les ports de l'hôte Proxmox, des postes et de la borne Wi-Fi. Le port P8 est le trunk vers pfSense ETH2.

### Rôle des ports (schéma)

 | Port | Rôle | Configuration

 | P1 | Proxmox NIC1 (serveurs) | VLAN 25 (accès ou trunk selon ta maquette)

 | P3 | Postes utilisateurs | Accès VLAN 35, sans tag

 | P4 | Borne Wi-Fi (invités) | Accès VLAN 45, sans tag

 | P7 | PC administrateur | VLAN administration

 | P8 | Trunk vers pfSense ETH2 | VLAN 25, 35, 45 en tagué (802.1Q)

 | P2, P5, P6, SFP9, SFP10 | Libres | Non utilisés

### Procédure

- Connecte ton PC à un port, règle ton IP sur le même réseau que l'IP par défaut du switch (souvent 192.168.0.100, à vérifier), puis ouvre l'interface web.

- Menu VLAN > 802.1Q VLAN > VLAN Configuration : crée chaque VLAN (ID 25, 35, 45, administration).

- Pour chaque VLAN, coche les ports : Untagged pour les ports d'accès (P3, P4, P7), Tagged pour le trunk (P8) et P1 si Proxmox doit recevoir plusieurs VLAN.

- Menu VLAN > Port PVID : donne le VLAN par défaut à chaque port d'accès (PVID 35 sur P3, 45 sur P4…).

- Sauvegarde la configuration (Save Config) avant de quitter.

Oublier le tag sur le trunk P8 coupe la communication entre pfSense et les VLAN. Et un port d'accès mal taggé ne donne pas d'adresse aux postes.

Test : un poste branché sur P3 doit recevoir une adresse 192.168.35.x. Un ping vers pfSense doit répondre.

## Artica (blocage de sites)

Artica est le proxy et filtre web. Il bloque des sites en fonction de listes ou de catégories.

### Objectif type

Bloquer l'accès à un site (ex. un réseau social) pour les postes du VLAN 35, tout en laissant le reste d'Internet accessible.

### Procédure

- Ouvre l'interface web d'Artica : https://192.168.25.5, puis connecte-toi.

- Repère le module de filtrage web (il s'appelle souvent « Proxy », « Filtrage » ou « Catégories »).

- Ajoute le domaine à bloquer (ex. facebook.com) dans la liste de sites bloqués, ou sélectionne la catégorie correspondante.

- Applique la configuration (bouton d'application ou de rechargement du service).

- Configure les postes pour passer par le proxy : adresse 192.168.25.5, port du proxy (souvent 3128, à vérifier). Le plus simple est une GPO : Configuration utilisateur > Préférences > Paramètres du panneau de configuration > Options Internet > Connexions.

- Teste depuis un poste du VLAN 35 : le site bloqué doit afficher une page d'interdiction, un site autorisé doit s'ouvrir.

Le filtrage d'un site en HTTPS se fait sur le nom de domaine. Pour une liste précise, bloque le domaine (ex. facebook.com) et pas seulement une page. Vérifie aussi que pfSense n'autorise pas l'accès direct à Internet, sinon les postes contournent le proxy.

## Zabbix (surveillance)

Zabbix surveille la disponibilité et les performances des équipements : serveurs, services réseau, switch, pare-feu.

### Concepts à connaître

 | Terme | Rôle

 | Hôte | L'équipement surveillé (serveur, switch, pfSense…).

 | Interface | Comment joindre l'hôte : Agent (port 10050), SNMP (161), ou simple check (ping, port TCP).

 | Template | Ensemble d'éléments et de déclencheurs prêts à l'emploi.

 | Élément (item) | Une donnée mesurée (CPU, espace disque, ping, port).

 | Déclencheur (trigger) | Condition qui signale un problème.

 | Action | Ce qui se passe quand un déclencheur s'active (message, notification).

### Procédure : ajouter un hôte

- Ouvre l'interface : http://192.168.25.4/zabbix (chemin à vérifier).

- Menu Configuration > Hôtes > Créer un hôte. Donne un nom, un groupe (ex. Serveurs), puis l'adresse IP dans l'interface.

- Onglet Templates : ajoute le template adapté (ex. Windows by Zabbix agent, Linux by Zabbix agent, ICMP Ping, ou un template SNMP pour le switch et pfSense).

- Enregistre, puis va dans Surveillance > Hôtes : l'hôte doit apparaître avec le statut « disponible » (vert).

### Surveiller un service simple (ping ou port)

- Sur l'hôte, ouvre Éléments et crée un élément, par exemple « ICMP ping » (type Simple check) ou « Port TCP 443 » (type Simple check, clé net.tcp.port[ip,443]).

- Crée un déclencheur : par exemple « ping échoué » (expression : last(/NomHote/icmpping)=0, à adapter à ta clé).

- Crée une action (Alertes > Actions) : condition sur la sévérité, opération « envoyer un message » à un utilisateur.

- Vérifie dans Surveillance > Derniers événements et Surveillance > Graphiques.

### Surveiller un switch ou pfSense (SNMP)

- Active SNMP sur l'équipement (community ou SNMPv3, selon la maquette).

- Dans Zabbix, configure l'interface de type SNMP sur le port 161, puis lie un template SNMP.

- Sur pfSense, autorise UDP 161 depuis le VLAN d'administration (Firewall > Rules).

### Vérifier qu'un agent répond

```
zabbix_get -s 192.168.25.1 -k agent.ping
```

Réponse 1 : l'agent répond. Sinon, vérifie le port 10050 et le pare-feu.

## XiVO (téléphonie IP)

XiVO est un autocommutateur téléphonique basé sur Asterisk. On crée des utilisateurs, des lignes SIP et des numéros internes.

### Procédure

- Connecte-toi à l'interface web de XiVO : https://192.168.25.6, avec le compte administrateur fourni.

- Services > Utilisateurs > Ajouter : prénom, nom et numéro interne (ex. 1001).

- Lignes SIP (ou Lignes) > Ajouter : crée une ligne SIP avec un nom d'utilisateur et un mot de passe, puis associe-la à l'utilisateur.

- Standard / Numéros : vérifie que l'extension (1001) est bien reliée à l'utilisateur.

- Pour un groupe de sonnerie : Services > Groupes d'appel > Ajouter, puis ajoute les membres.

- Configure un softphone (ex. Zoiper ou MicroSIP) avec le serveur 192.168.25.6, l'utilisateur et le mot de passe SIP.

- Teste : un appel entre deux softphones inscrits doit sonner et être décroché.

Si le softphone reste « non enregistré », vérifie l'identifiant SIP, le mot de passe, le port et le pare-feu pfSense (UDP 5060 et les ports RTP).

## FOG (capture et déploiement d'images)

FOG capture l'image d'un poste modèle, puis la déploie sur d'autres postes via le réseau (PXE).

### Préparer le poste modèle

- Installe Windows et les logiciels voulus sur la machine modèle.

- Généralise-la avec Sysprep : C:\Windows\System32\Sysprep\sysprep.exe /generalize /oobe /shutdown.

- Démarre la machine en PXE (touche F12 au démarrage, « Boot réseau ») pour la mettre en mode capture.

### Procédure dans l'interface FOG

- Ouvre http://192.168.25.8/fog, connecte-toi.

- Images > Nouvelle image : nom, type (Windows NTFS en général), chemin de stockage.

- Hôtes > Nouvel hôte : nom et adresse MAC du poste à déployer, puis associe l'image.

- Tâches : lance une tâche Capture depuis le poste modèle, puis une tâche Déploiement vers les hôtes.

### Amorçage PXE (pfSense)

Le poste doit contacter FOG pour démarrer. Dans pfSense, DHCP du VLAN concerné : Next server = adresse de FOG (192.168.25.8), Default BIOS file name = le fichier d'amorçage indiqué par FOG (souvent undionly.kpxe ou ipxe.efi).

Test : un poste sur le réseau démarre sur un menu FOG, puis reçoit l'image.

## Zevenet (répartition de charge)

Zevenet distribue les requêtes web entre WEB1 et WEB2 pour répartir la charge.

### Concepts

- Ferme (farm) : le service réparti, avec un profil (HTTP) et un port d'écoute.

- IP virtuelle : l'adresse que les clients contactent (ex. 192.168.55.6 ou une autre adresse libre de la DMZ).

- Backends : les serveurs réels (WEB1 192.168.55.4, WEB2 192.168.55.5).

- Health check : vérification régulière que chaque backend répond.

### Procédure

- Ouvre l'interface Zevenet (https://192.168.55.6, avec le port indiqué à l'installation, souvent 444 ou 8443 à vérifier).

- Menu Farms > Add farm : nom, profil HTTP, IP virtuelle et port (ex. 80).

- Ajoute les backends : 192.168.55.4:80 et 192.168.55.5:80.

- Choisis l'algorithme de répartition (round-robin pour commencer).

- Active le health check (intervalle de quelques secondes), puis démarre la ferme.

- Sur WEB1 et WEB2, mets une page d'accueil différente (ex. « Serveur WEB1 ») pour voir la répartition.

### Tester

```
curl http://IP_VIRTUELLE
```

Des appels successifs doivent alterner entre WEB1 et WEB2. Si un serveur est arrêté, le health check doit le sortir du pool.

## Commandes de diagnostic

 | Commande | Usage

 | ipconfig /all | Adresse IP, passerelle, DNS du poste.

 | ping 192.168.25.4 | Test de connectivité (ICMP).

 | tracert 192.168.55.6 | Chemin suivi par les paquets (passerelles).

 | nslookup ad1.prizzcorp.local | Test de résolution DNS (adapte le nom à ton domaine).

 | Test-NetConnection 192.168.25.6 -Port 443 | Test d'un port TCP (PowerShell).

 | gpupdate /force et gpresult /r | Appliquer et vérifier les GPO.

Méthode générale : tester d'abord la couche basse (ping), puis le port (Test-NetConnection), puis le service (navigateur ou softphone), puis la configuration du service.
