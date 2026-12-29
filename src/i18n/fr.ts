/** French puts a space before ? ! : ; » and after «. Make it unbreakable, so a sign never starts a line. */
const unbreakable = <T>(value: T): T => {
  if (typeof value === 'string') return value.replace(/ (?=[?!:;»])|(?<=«) /g, '\u00a0') as T;
  if (Array.isArray(value)) return value.map(unbreakable) as T;
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, unbreakable(item)])) as T;
  return value;
};

export const fr = unbreakable({
  nav: {
    label: 'Navigation principale',
    open: 'Ouvrir le menu',
    skip: 'Aller au contenu',
    home: 'Tasshil, accueil',
    custom: 'Logiciel sur mesure',
    work: 'Réalisation',
    dentilo: 'Dentilo',
    about: 'À propos',
    contact: 'Contact',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
  },
  common: {
    project: 'Parler de votre projet',
    whatsapp: 'Écrire sur WhatsApp',
    call: 'Appeler Tasshil',
    message: 'Salam Tasshil, je voudrais parler d’un projet de logiciel.',
    draft: 'À compléter',
    demo: 'Dentilo, avec des patients fictifs.',
    tagline: 'Studio de logiciels métiers, Algérie',
    faq: 'Questions fréquentes',
  },
  closing: {
    title: 'Racontez-nous votre journée de travail.',
    text: 'Un message suffit pour commencer.',
  },
  home: {
    title: 'Tasshil : logiciels métiers sur mesure en Algérie',
    description:
      'Tasshil conçoit, installe et suit le logiciel qui gère votre activité : clients, rendez-vous, stock et paiements. En français et en arabe.',
    h1: 'Chaque métier mérite son propre logiciel.',
    intro:
      'Nous concevons, installons et suivons le logiciel qui gère votre activité : clients, rendez-vous, stock et paiements.',
    seeWork: 'Voir notre réalisation',
    hero: {
      label: 'Exemple : trois notes sur papier deviennent trois lignes claires dans un logiciel.',
      notes: [
        ['Karim, jeudi', '10h30 ?'],
        ['Reste', '4 000 DA'],
        ['commander', '12 filtres !!'],
      ],
      day: 'Jeudi',
      example: 'Exemple',
      rows: [
        { title: '10:30 · Karim B.', detail: 'Rendez-vous', state: 'Confirmé' },
        { title: 'Reste 4 000 DA', detail: 'Paiement client', state: 'À relancer' },
        { title: 'Filtre à huile', detail: '2 en stock', state: 'À commander' },
      ],
    },
    video: {
      title: 'Tasshil en vidéo',
      text: 'Qui nous sommes et comment nous travaillons avec vous.',
      soon: 'Vidéo à venir',
    },
    problems: {
      title: 'Vous entendez ça chaque semaine ?',
      items: [
        { said: '« C’est noté dans le cahier, mais où ? »', answer: 'Un seul agenda, visible par toute l’équipe.' },
        { said: '« Il en reste combien en stock ? »', answer: 'Le stock se met à jour à chaque vente ou utilisation.' },
        { said: '« Qui n’a pas encore payé ? »', answer: 'Les restes à payer s’affichent client par client.' },
        { said: '« Le logiciel ne fait pas comme nous. »', answer: 'Nous partons de votre façon de travailler.' },
      ],
    },
    proof: {
      title: 'Notre premier logiciel : Dentilo',
      text: 'Dentilo gère un cabinet dentaire au complet : patients, rendez-vous, paiements, stock, laboratoire et feuilles CNAS. Il fonctionne même sans internet.',
      how: 'Voir comment nous l’avons construit',
      dentist: 'Vous êtes dentiste ? Découvrir Dentilo',
    },
    trade: {
      title: 'Quel est votre métier ?',
      text: 'Choisissez, et votre message est déjà écrit.',
    },
    people: {
      title: 'Derrière Tasshil',
      text: 'Vous parlez directement à ceux qui construisent votre logiciel.',
      more: 'Faire connaissance',
    },
  },
  method: {
    title: 'De votre journée de travail à votre logiciel',
    receive: 'Vous recevez',
    steps: [
      { name: 'Écouter', text: 'Nous regardons avec vous une journée de travail normale.', gives: 'Un résumé écrit et un devis' },
      { name: 'Dessiner', text: 'Nous préparons les écrans avant de programmer.', gives: 'Une maquette à essayer' },
      { name: 'Construire', text: 'Nous développons et testons étape par étape.', gives: 'Une version de test à chaque étape' },
      { name: 'Installer', text: 'Nous mettons en place, formons votre équipe et restons joignables.', gives: 'Le logiciel, un guide et un contact direct' },
    ],
  },
  builder: {
    trade: 'Votre métier',
    need: 'Ce que vous voulez simplifier',
    today: 'Vous travaillez aujourd’hui avec',
    message: 'Votre message',
    send: 'Envoyer sur WhatsApp',
    note: 'Ce site n’envoie et n’enregistre rien. Le message s’ouvre dans WhatsApp et vous l’envoyez vous-même.',
    greeting: 'Salam Tasshil, ',
    ending: ' et je cherche un logiciel adapté à mon travail.',
    needIntro: ' Je voudrais simplifier : ',
    todayIntro: ' Aujourd’hui, je travaille avec ',
    separator: ', ',
    dentist: { label: 'Cabinet dentaire', says: 'j’ai un cabinet dentaire' },
    trades: [
      { label: 'Restaurant', says: 'je tiens un restaurant' },
      { label: 'Cabinet médical', says: 'j’ai un cabinet médical' },
      { label: 'Pièces auto', says: 'j’ai un magasin de pièces auto' },
      { label: 'Pharmacie', says: 'j’ai une pharmacie' },
      { label: 'Laboratoire', says: 'j’ai un laboratoire' },
      { label: 'Boutique en ligne', says: 'j’ai une boutique en ligne' },
      { label: 'Autre métier', says: 'j’ai une activité un peu différente' },
    ],
    needs: ['Clients', 'Rendez-vous', 'Stock', 'Paiements', 'Documents', 'Autre chose'],
    tools: [
      { label: 'Papier', says: 'du papier' },
      { label: 'Excel', says: 'Excel' },
      { label: 'Un logiciel', says: 'un logiciel qui ne me convient pas' },
    ],
  },
  custom: {
    title: 'Logiciel sur mesure pour votre métier | Tasshil',
    description:
      'Un logiciel de gestion construit autour de votre travail : clients, rendez-vous, stock, paiements et documents. Devis écrit avant de commencer.',
    h1: 'Un logiciel construit autour de votre travail.',
    intro: 'Des écrans qui suivent l’ordre de vos journées, avec les mots que vous utilisez déjà.',
    fit: {
      title: 'Est-ce fait pour vous ?',
      yes: {
        title: 'Oui, si…',
        items: [
          'vous notez la même information à plusieurs endroits ;',
          'vos fichiers Excel ne suivent plus ;',
          'aucun logiciel essayé ne correspond à votre métier.',
        ],
      },
      no: {
        title: 'Un logiciel tout prêt suffit, si…',
        items: [
          'votre besoin est le même que partout, comme la messagerie ;',
          'il vous faut une solution dès demain ;',
          'un outil existant fait déjà l’essentiel.',
        ],
      },
      note: 'Si un outil tout prêt vous suffit, nous vous le dirons.',
    },
    modules: {
      title: 'Ce que votre logiciel peut réunir',
      items: [
        { icon: 'users', name: 'Clients', text: 'Un dossier par client, avec tout son historique.' },
        { icon: 'calendar', name: 'Rendez-vous', text: 'La journée, la semaine, et l’état de chaque rendez-vous.' },
        { icon: 'box', name: 'Stock', text: 'Les quantités, les mouvements et une alerte avant la rupture.' },
        { icon: 'wallet', name: 'Paiements', text: 'Le total, le payé et le reste pour chaque client.' },
        { icon: 'file', name: 'Documents', text: 'Devis, factures et attestations prêts à imprimer.' },
        { icon: 'lock', name: 'Accès', text: 'Chacun voit ce dont il a besoin pour son travail.' },
      ],
    },
    price: {
      title: 'Comment le prix est fixé',
      text: 'Le prix dépend du nombre d’écrans et des règles de votre métier. Après notre premier échange, vous recevez un devis écrit. Rien ne commence avant votre accord.',
    },
    faq: [
      { q: 'Combien de temps faut-il ?', a: 'Cela dépend de la taille du projet. Le devis indique les étapes et une date pour chacune.' },
      { q: 'À qui appartiennent les données ?', a: 'À vous. Le devis précise aussi ce qui vous est remis à la fin du projet, y compris pour le code.' },
      { q: 'Le logiciel peut-il fonctionner sans internet ?', a: 'Oui. Dentilo fonctionne déjà ainsi : tout est installé sur l’ordinateur du cabinet.' },
      { q: 'Et si je veux changer quelque chose plus tard ?', a: 'Vous nous expliquez le changement, nous le chiffrons, et vous décidez.' },
      { q: 'Peut-il être en arabe ?', a: 'Oui. Dentilo existe en français et en arabe, et votre logiciel peut l’être aussi.' },
    ],
  },
  work: {
    title: 'Dentilo, notre réalisation pour les cabinets dentaires | Tasshil',
    description:
      'Comment Tasshil a réuni l’agenda, les dossiers, les paiements et le stock d’un cabinet dentaire dans un seul logiciel, qui fonctionne sans internet.',
    h1: 'Dentilo : le travail d’un cabinet dentaire dans un seul logiciel.',
    intro: 'Une seule visite chez le dentiste touche l’agenda, le dossier, la caisse, le stock et parfois le laboratoire. Sur papier, ce sont cinq endroits différents.',
    facts: [
      { name: 'Métier', value: 'Cabinet dentaire' },
      { name: 'Utilisateurs', value: 'Dentiste et accueil' },
      { name: 'Langues', value: 'Français et arabe' },
      { name: 'Installation', value: 'Sur l’ordinateur du cabinet' },
    ],
    decisions: 'Ce que nous avons simplifié',
    items: [
      { shot: 'agenda', title: 'La journée se lit d’un coup d’œil', text: 'Chaque rendez-vous a un état : à venir, arrivé, en cours, terminé. L’accueil et le dentiste voient la même chose.' },
      { shot: 'patient', title: 'Le reste à payer est toujours visible', text: 'Le total, le payé et le reste sont en haut de chaque dossier. Personne ne refait le calcul.' },
      { shot: 'odonto', title: 'Le dossier parle comme le dentiste', text: 'Les soins sont marqués sur un schéma des dents : carie, obturation, couronne, bridge.' },
      { shot: 'stock', title: 'Le stock prévient avant la rupture', text: 'Chaque article a un seuil d’alerte. Les consommables liés à un soin sont retirés du stock quand le soin est enregistré.' },
    ],
    choices: {
      title: 'Nos choix techniques',
      items: [
        { icon: 'offline', name: 'Sans internet', text: 'Une coupure de connexion n’arrête pas le cabinet.' },
        { icon: 'shield', name: 'Données au cabinet', text: 'Les dossiers restent sur l’ordinateur du cabinet.' },
        { icon: 'backup', name: 'Sauvegarde chaque jour', text: 'Le logiciel vérifie aussi chaque semaine que la sauvegarde peut être restaurée.' },
        { icon: 'network', name: 'Plusieurs postes', text: 'L’accueil et le fauteuil travaillent ensemble sur le même réseau.' },
      ],
    },
    similar: 'Vous avez un projet dans un autre métier ?',
    dentist: 'Vous êtes dentiste ? Découvrir Dentilo',
  },
  dentilo: {
    title: 'Dentilo, logiciel de gestion pour cabinet dentaire en Algérie',
    description:
      'Patients, rendez-vous, paiements, stock et feuilles CNAS sur l’ordinateur de votre cabinet. Dentilo fonctionne sans internet, en français et en arabe.',
    h1: 'Votre cabinet dentaire, simplement organisé. Même sans internet.',
    intro: 'Dentilo réunit les patients, les rendez-vous, les paiements, le stock et les feuilles CNAS sur l’ordinateur de votre cabinet.',
    trial: 'Demander un essai',
    trialMessage: 'Salam Tasshil, je suis dentiste et je voudrais essayer Dentilo.',
    see: 'Voir les écrans',
    moments: 'Une journée avec Dentilo',
    items: [
      { shot: 'agenda', title: 'Le matin, la journée est prête', text: 'Vous voyez les rendez-vous, qui est arrivé et qui est au fauteuil.' },
      { shot: 'odonto', title: 'Au fauteuil, le dossier est ouvert', text: 'Antécédents, soins et schéma dentaire sont dans la même fiche.' },
      { shot: 'patient', title: 'À l’accueil, le compte est juste', text: 'Vous encaissez, et le reste à payer se met à jour.' },
      { shot: 'stock', title: 'Le soir, vous savez quoi commander', text: 'Les articles presque épuisés sont signalés.' },
    ],
    also: {
      title: 'Et aussi',
      items: ['Devis à imprimer', 'Feuilles CNAS et DSP', 'Ordonnances et certificats', 'Commandes au laboratoire', 'Suivi de la stérilisation', 'Accès séparés pour le dentiste et l’accueil'],
    },
    offline: {
      title: 'Vos données restent au cabinet',
      text: 'Dentilo est installé sur votre ordinateur. Il ne dépend ni d’une connexion ni d’un serveur à l’étranger.',
      items: [
        { icon: 'offline', name: 'Coupure d’internet', text: 'Vous continuez à travailler normalement.' },
        { icon: 'backup', name: 'Sauvegarde automatique', text: 'Une sauvegarde par jour, que vous pouvez copier sur une clé USB.' },
        { icon: 'network', name: 'Deuxième ordinateur', text: 'L’accueil peut se connecter par le réseau du cabinet.' },
      ],
    },
    offer: {
      title: 'Pour commencer',
      items: ['Installation sur votre ordinateur', 'Guide d’utilisation', 'Appel d’explication avec votre équipe', 'Français et arabe'],
      need: 'Il vous faut : un ordinateur sous Windows.',
      ask: 'Nous vous donnons le tarif et les conditions d’essai sur WhatsApp.',
      priceDraft: 'Prix à confirmer',
    },
    faq: [
      { q: 'Faut-il une connexion internet ?', a: 'Non. L’installation et le travail quotidien se font sans internet.' },
      { q: 'Que se passe-t-il si l’ordinateur tombe en panne ?', a: 'Vos données peuvent être restaurées à partir d’une sauvegarde. Gardez-en une copie sur une clé USB ou un disque externe.' },
      { q: 'Peut-on l’utiliser sur plusieurs ordinateurs ?', a: 'Oui, s’ils sont sur le même réseau dans le cabinet.' },
      { q: 'Puis-je reprendre mes anciens dossiers ?', a: 'Cela dépend de leur format. Montrez-nous un exemple et nous vous dirons ce qui est possible.' },
    ],
  },
  about: {
    title: 'À propos de Tasshil',
    description: 'Tasshil est un studio algérien qui construit des logiciels simples pour les métiers qui travaillent encore sur papier ou avec Excel.',
    h1: 'Tasshil veut dire rendre facile.',
    intro: 'Trop souvent, c’est l’entreprise qui s’adapte au logiciel. Nous faisons l’inverse.',
    team: { title: 'Qui nous sommes', draft: 'Votre présentation en deux phrases : qui vous êtes et pourquoi vous avez créé Tasshil.', photo: 'Photo de l’équipe' },
    rules: {
      title: 'Comment nous travaillons',
      items: [
        { name: 'Vos mots, pas les nôtres', text: 'Les écrans utilisent le vocabulaire de votre métier.' },
        { name: 'Un écran, une tâche', text: 'On doit comprendre quoi faire sans formation longue.' },
        { name: 'Nous restons joignables', text: 'Vous gardez un contact direct après l’installation.' },
      ],
    },
  },
  contact: {
    title: 'Contacter Tasshil',
    description: 'Décrivez votre métier et votre besoin en trois choix. Votre message WhatsApp est prêt, et vous l’envoyez quand vous voulez.',
    h1: 'Parlons de votre travail.',
    intro: 'Trois choix rapides, et votre message est prêt.',
    direct: 'Vous préférez parler ?',
    instagram: 'Instagram',
  },
  legal: {
    title: 'Mentions légales | Tasshil',
    description: 'Identité de l’éditeur et hébergement du site Tasshil.',
    h1: 'Mentions légales',
    editor: 'Éditeur du site',
    labels: { name: 'Nom', company: 'Entreprise', registration: 'Registre du commerce ou statut', address: 'Adresse', phone: 'Téléphone', email: 'E-mail' },
    host: 'Hébergement',
    hostText: 'Ce site est hébergé par',
    content: 'Contenu',
    contentText: 'Les écrans de Dentilo montrés sur ce site contiennent des patients fictifs.',
  },
  privacy: {
    title: 'Confidentialité | Tasshil',
    description: 'Ce que le site Tasshil fait, et ne fait pas, avec vos informations.',
    h1: 'Confidentialité',
    sections: [
      { title: 'Sur ce site', text: 'Ce site n’utilise pas de cookies, n’a pas de compte et n’enregistre pas les choix que vous faites dans ses formulaires.' },
      { title: 'Quand vous nous écrivez', text: 'Votre message passe par WhatsApp ou par téléphone. Nous utilisons vos coordonnées seulement pour vous répondre et suivre votre projet. WhatsApp applique ses propres règles de confidentialité.' },
      { title: 'Hébergement', text: 'Notre hébergeur peut garder des journaux techniques, comme l’adresse IP, pour la sécurité et le bon fonctionnement du site.' },
      { title: 'Dans Dentilo', text: 'Les dossiers des patients sont enregistrés sur l’ordinateur du cabinet. Ils ne passent pas par ce site.' },
      { title: 'Vos demandes', text: 'Pour consulter, corriger ou supprimer les informations que vous nous avez envoyées, écrivez-nous sur WhatsApp ou appelez-nous.' },
    ],
  },
});

export type Text = typeof fr;
