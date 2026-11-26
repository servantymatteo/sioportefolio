/*
  Procédures et tutoriels publiés sur Google Drive.
  Le site est exporté en statique (OVH) : la liste est écrite ici plutôt que
  lue par une route API, qui n'existe pas sur un hébergement statique.
*/

export const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1D5jXhFzvpnm1oPK0MVo0I0ncfuwlh8IA";

export interface DriveDoc {
  title: string;
  category: string;
  kind: "pdf" | "dossier";
  viewUrl: string;
  downloadUrl?: string;
}

const file = (id: string) => ({
  viewUrl: `https://drive.google.com/file/d/${id}/view`,
  downloadUrl: `https://drive.google.com/uc?export=download&id=${id}`,
});

const folder = (id: string) => ({
  viewUrl: `https://drive.google.com/drive/folders/${id}`,
});

export const DRIVE_DOCS: DriveDoc[] = [
  {
    title: "Procédure d'isolation multi-promo sous Proxmox VE",
    category: "Virtualisation Proxmox",
    kind: "pdf",
    ...file("1lFz6f3LA9eaGTA_ZJFS9C2HyhLij8udp"),
  },
  {
    title: "Tutoriel pfSense pour débutants",
    category: "Pare-feu et sécurité",
    kind: "pdf",
    ...file("1JnsiWGZGoXUjs0lra1ARo4c5nr9ZC0OS"),
  },
  {
    title: "Tutoriel Switch Planet : configuration VLAN",
    category: "Switch et VLAN",
    kind: "pdf",
    ...file("1sw1mQVKdhvqWMPkp2ru_uKbvDwaUnUrF"),
  },
  {
    title: "Procédure AD1EX (captures)",
    category: "Systèmes et AD",
    kind: "dossier",
    ...folder("1IjkXc9x9YiPA4jLw_w9lYsnSMuA-v6_b"),
  },
  {
    title: "Vidéos tutos",
    category: "Vidéos",
    kind: "dossier",
    ...folder("12S_K1B_rNBNZ20wVFrtttB1WzqDMBLxG"),
  },
];
