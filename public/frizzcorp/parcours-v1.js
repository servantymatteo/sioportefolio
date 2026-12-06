(() => {
const paths=[
["Relier un poste au VLAN 35","Du pare-feu jusqu’au port du poste utilisateur.",[["Créer le VLAN sur pfSense","pf-vlan"],["Déclarer les VLAN sur le PLANET","planet-vlan"],["Configurer le trunk P8","planet-trunk"],["Affecter le port P3","planet-access"],["Distribuer les adresses par DHCP","pf-dhcp"]]],
["Donner accès au partage Compta","Du compte de domaine au lecteur réseau.",[["Créer l’utilisateur et son groupe","ad-utilisateurs"],["Joindre le poste au domaine","ad-domaine"],["Attribuer les droits au groupe","ad-partage"],["Monter le lecteur par GPO","gpo-lecteur"]]],
["Vérifier la disponibilité du site","De la ferme web au contrôle vu par les utilisateurs.",[["Réunir WEB1 et WEB2 dans Zevenet","zev-ferme"],["Contrôler la santé des serveurs","zev-sante"],["Tester la bascule","zev-bascule"],["Contrôler la page avec Zabbix","zbx-web"]]]
];
function render(){
const main=document.querySelector('main');
const hero=main?.querySelector('.library-hero');
if(!hero||main.querySelector('.fc-paths')) return;
const section=document.createElement('section');section.className='fc-paths';
section.innerHTML='<h2>Parcours guidés</h2><p>Choisissez un objectif et ouvrez les fiches dans l’ordre du TP.</p><div>'+paths.map(([title,desc,steps])=>'<details><summary>'+title+'</summary><p>'+desc+'</p><ol>'+steps.map(([label,id])=>'<li><a href="#tutorial/'+id+'">'+label+'</a></li>').join('')+'</ol></details>').join('')+'</div>';
hero.after(section)
}
render();new MutationObserver(render).observe(document.body,{childList:true,subtree:true})
})();
