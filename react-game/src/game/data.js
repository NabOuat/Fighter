export const fighters = [
  { id:'abla_pokou', name:'Abla Pokou', title:'La reine du Comoé', region:'Pays baoulé', color:'#63d9ca', power:3, speed:3, reach:4, pace:220, strength:1, special:'Vague du Comoé', description:'Un sceptre royal, une volonté inébranlable. Maîtrisez la distance et déchaînez la puissance du fleuve.', quote:'La force d’un peuple ne s’éteint jamais.' },
  { id:'itsa', name:'Itsa', title:'Le gardien de la savane', region:'Terres de la savane', color:'#e9ba69', power:4, speed:2, reach:5, pace:190, strength:1.12, special:'Souffle de la savane', description:'Patient et redoutable à distance. Le gardien transforme chaque ouverture en une frappe décisive.', quote:'Écoute la terre. Elle te montre le chemin.' },
  { id:'dakon', name:'Dakon', title:'La lame indomptable', region:'Royaume de Kumasi', color:'#ec8b68', power:4, speed:5, reach:2, pace:265, strength:0.95, special:'Lame de braise', description:'Rapprochez-vous, enchaînez, disparaissez. Un combattant agile dont la lame ne laisse aucun répit.', quote:'Ma légende commence ici.' },
];
export const stages = [
  {id:'village_aube', name:'Ouamelhoro', subtitle:'Le village à l’aube', time:'06:24', note:'Là où les légendes se rencontrent.'},
  {id:'comoe_crue', name:'Le fleuve Comoé', subtitle:'Les eaux ancestrales', time:'17:42', note:'Le fleuve se souvient de chaque combat.'},
  {id:'kumasi_nuit', name:'Kumasi', subtitle:'La nuit des rois', time:'22:16', note:'Sous les étoiles, le royaume retient son souffle.'},
  {id:'savane_itsa', name:'La grande savane', subtitle:'Au-delà des frontières', time:'18:05', note:'La terre des gardiens n’oublie jamais.'},
];
export const asset = path => `${import.meta.env.BASE_URL}assets/${path}`;
export const portrait = id => asset(`fighters/${id}/idle/frame_01.png`);
export const controls = [ ['← → / Q D','Se déplacer'], ['↑ / Z','Sauter'], ['↓ / S','S’accroupir'], ['J','Attaque / combo'], ['K','Coup puissant'], ['L (maintenir)','Garde'], ['U','Spécial · 25 énergie'], ['I','Éveil · 100 énergie'], ['Échap','Pause'] ];
