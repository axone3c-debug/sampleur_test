// Bibliothèque du sampler La Grappe, version 3
// Une ligne par son. Les champs :
//   nom     : texte de la tuile
//   artiste : pour Spotify, affiché dans la colonne En cours
//   onglet  : "show", "ambiances" ou "bruitages"
//   ligne   : onglet show seulement, le moment où ranger le son (voir SHOW_LIGNES)
//   groupe  : ambiances et bruitages, petit titre de rangement (facultatif)
//   fichier : son local, rangé dans le dossier sons
//   spotify : lien du titre (dans Spotify : Partager, puis Copier le lien)
//   duree   : durée en secondes (affichée avant connexion à Spotify)
//   boucle  : true si le son tourne en boucle
//   debut   : départ en secondes (facultatif)
//   mots    : mots-clés pour la recherche (facultatif)

window.SHOW_LIGNES = ["Ouverture", "Présentation", "Début d'impro", "Caucus", "Fin d'impro", "Fin"];

window.BIBLIO = [
  // ---- Show : titres de la playlist « impro », répartis au hasard entre les moments ----
  // Ouverture
  { nom: "Vem Dançar Kuduro", artiste: "Lucenzo, Big Ali", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/4gZmh4Rh6HL8UFl6RBU6R7", duree: 205 },
  { nom: "Seven Nation Army", artiste: "The White Stripes", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/3m6KkYKdnbffMpGd9Pm9FP", duree: 231 },
  { nom: "I Kissed A Girl", artiste: "Katy Perry", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/3wykrfJUPXBWG2YQj1o1TF", duree: 179 },
  { nom: "Dañs Gwadek 1", artiste: "Les Ramoneurs De Menhirs, Louise Ebrel", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/22lGTOqy7wNT3SNvHfbOU0", duree: 243 },
  { nom: "Amor de Mis Amores", artiste: "Chico & The Gypsies", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/3zZhUs6p17cb84VDaSHZ2X", duree: 220 },
  { nom: "Prayer In C", artiste: "Lilly Wood and The Prick, Robin Schulz", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/5HdUMBc7AhPFhlPDZUpSwf", duree: 190 },
  { nom: "Out of Time Man", artiste: "Mano Negra", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/5gadrptR2djsXrCg6R3HAw", duree: 172 },
  { nom: "Laisse parler les gens", artiste: "Jocelyne Labylle, Cheela, Jacob Desvarieux, Passi", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/2mmQ134PCxqn3wJsd2g9Xz", duree: 203 },
  { nom: "Pretty Fly (For a White Guy)", artiste: "The Offspring", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/15HadeuRG9THazDGzLH8ZU", duree: 188 },
  { nom: "Last Night", artiste: "Madison's Band", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/2fHHwtwpcVJ8ZGmJJ70Vgk", duree: 269 },
  { nom: "Je veux te voir", artiste: "Yelle", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/4H9637mkUDyk9Rq0WgDEwc", duree: 261 },
  { nom: "Survivor", artiste: "Tshegue", onglet: "show", ligne: "Ouverture", spotify: "https://open.spotify.com/track/4rbWwJEljriHXJEwejaQAc", duree: 215 },
  // Présentation
  { nom: "Va y avoir du sport", artiste: "Silmarils, Mario Caltado Jr", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/1oE5WEHiHjbS4VKOCF6O2F", duree: 181 },
  { nom: "Banana Split", artiste: "Les Fatals Picards, Lio", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/0d33HR5KCaVKTnvXIBqLXS", duree: 170 },
  { nom: "Waka Waka (This Time for Africa) Song]", artiste: "Shakira, Freshlyground", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/2Cd9iWfcOpGDHLz6tVA3G4", duree: 202 },
  { nom: "The Magic Key", artiste: "One-T", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/1VsuSOEVhuCaybeb1rFeCM", duree: 228 },
  { nom: "Just Because of You", artiste: "Gilbert Montagné", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/7ml98FT3ltWjQIwJE7zb5i", duree: 193 },
  { nom: "Le coach", artiste: "Soprano, Vincenzo", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/1RighqmKZNqLP9rklJ4HCz", duree: 200 },
  { nom: "Ma demoiselle", artiste: "Collectif Métissé", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/2kth7W7n9fQhgyhzPTp6dT", duree: 190 },
  { nom: "Cosmo", artiste: "Soprano", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/5kNxtwmwZuRCuY51CZH3aI", duree: 183 },
  { nom: "Et alors !", artiste: "Shy'm", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/4nZzwGvWRuyauiErMKX9Mm", duree: 185 },
  { nom: "Un Gaou à Oran", artiste: "113, MAGIC SYSTEM, Mohamed Lamine", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/3uSAxseAKNtru6wAx2XsGH", duree: 209 },
  { nom: "Cielo Ciego", artiste: "Boulevard des Airs", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/6wDdGjCk8qv62X0f2rcWYe", duree: 218 },
  { nom: "Bisso Na bisso", artiste: "Bisso na Bisso", onglet: "show", ligne: "Présentation", spotify: "https://open.spotify.com/track/7pQKLGoSPL8tVSEofWxC2w", duree: 249 },
  // Début d'impro
  { nom: "Balada", artiste: "Gusttavo Lima", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/2HHyqgKE4f1BOhJmMfkVF4", duree: 201 },
  { nom: "WTF", artiste: "HUGEL, Amber Van Day", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/0gn93i7HJt0calph67R5Wu", duree: 160 },
  { nom: "Barbie Girls", artiste: "Bande à Part", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/5MZmq7AkFHOEHhykSylT8P", duree: 290 },
  { nom: "C'est beau la bourgeoisie", artiste: "Discobitch", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/7FKjSGLcD6feZM2kxSGWn0", duree: 209 },
  { nom: "Blurred Lines", artiste: "Robin Thicke, T.I., Pharrell Williams", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/0XzkemXSiXJa7VgDFPfU4S", duree: 263 },
  { nom: "Les copains d'abord", artiste: "Bande à Part", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/16kRPbNJAQbVNRuhgl9sqQ", duree: 160 },
  { nom: "Cheerleader", artiste: "OMI", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/023OVLNzXhX0j7CxswUt6D", duree: 180 },
  { nom: "Collectif Mégamix", artiste: "Collectif Métissé", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/0o12VH640bfdZbg0asn0cL", duree: 482 },
  { nom: "Makeba", artiste: "Jain", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/5JdLUE9D743ob2RtgmVpVx", duree: 249 },
  { nom: "Les copains d'abord", artiste: "Zephyr 21", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/4RoyOOIJEsPN0AKdCkJjaU", duree: 141 },
  { nom: "Sucré salé", artiste: "Logobi GT", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/2OfkDl4GUwUc6Xyj8Uqyhx", duree: 244 },
  { nom: "Les cornichons", artiste: "Nino Ferrer", onglet: "show", ligne: "Début d'impro", spotify: "https://open.spotify.com/track/3n56V2OXIOmlcKq5EG3aOS", duree: 189 },
  // Caucus
  { nom: "Lonesome Bop", artiste: "Mano Negra", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/0hQTPdN2hHe51Z7fJB5o57", duree: 150 },
  { nom: "Couleur café", artiste: "Bande à Part", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/4MvtlF5Q9hhxnVL5kz1iAO", duree: 259 },
  { nom: "Here Comes the Hotstepper", artiste: "iNi Kamoze, Salaam Remi", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/3QRM0qZB7oMYavveH0iEqx", duree: 250 },
  { nom: "Chihuahua", artiste: "DJ BoBo", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/6vALH5tZR5tlBXx0YBWXEx", duree: 180 },
  { nom: "Bisso Na bisso (Dessert)", artiste: "Bisso na Bisso", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/5Kww9q33LqtB1UdkfKmXR4", duree: 436 },
  { nom: "I Gotta Feeling", artiste: "Black Eyed Peas", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/70cTMpcgWMcR18t9MRJFjB", duree: 289 },
  { nom: "Crazy", artiste: "Gnarls Barkley, CeeLo Green, Danger Mouse", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/6FlAGda9qkDhTU7ctFM4uG", duree: 180 },
  { nom: "Who Let The Dogs Out", artiste: "Baha Men", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/1H5tvpoApNDxvxDexoaAUo", duree: 198 },
  { nom: "Hit the Road Jack", artiste: "Throttle", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/0KtW8YYwExpEVn3Jqy5iv7", duree: 160 },
  { nom: "Wavin' Flag", artiste: "K'NAAN", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/4nOygULhEuDO5ZBRNPFaso", duree: 212 },
  { nom: "Ça m'énerve", artiste: "Helmut Fritz", onglet: "show", ligne: "Caucus", spotify: "https://open.spotify.com/track/1P37gwlsx2ghfr8tGzJsRE", duree: 217 },
  // Fin d'impro
  { nom: "Waves", artiste: "Mr. Probz, Robin Schulz", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/5Sf3GyLEAzJXxZ5mbCPXTu", duree: 208 },
  { nom: "Come", artiste: "Jain", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/1YrC8s6yZWw23QxW6rfM9f", duree: 162 },
  { nom: "Starlight", artiste: "The Supermen Lovers, Mani Hoffman", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/4UfupbARPxljVkBmuZlJnY", duree: 234 },
  { nom: "Rock This Party (Everybody Dance Now)", artiste: "Bob Sinclar, Cutee B., DollarMan, Big Ali", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/05cgqozElZsPDGlTztP2Tu", duree: 245 },
  { nom: "Pedida Perfeita Tararatata", artiste: "Flavel & Neto, Anna Torres, Jaimy Jay", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/45AsK5ha0nESGjvjzJjqYd", duree: 238 },
  { nom: "Sexy Bitch", artiste: "David Guetta, Akon", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/1B3t5xC2jzTgjDOwawchu8", duree: 195 },
  { nom: "The Kids Aren't Alright", artiste: "The Offspring", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/4sQJXbtxwoKHG7PwMRJ0Ig", duree: 179 },
  { nom: "CAN'T STOP THE FEELING!", artiste: "Justin Timberlake", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/1WkMMavIMc4JZ8cfMmxHkI", duree: 237 },
  { nom: "Don't Go Breaking My Heart", artiste: "Elton John, Kiki Dee", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/5nPdMALTEd7HOjn16oNf2X", duree: 275 },
  { nom: "Murder On The Dancefloor", artiste: "Sophie Ellis-Bextor", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/5rtpGGu3bPKsJEFjDGs63M", duree: 229 },
  { nom: "Vem Dancar Kuduro", artiste: "Lucenzo, Big Ali", onglet: "show", ligne: "Fin d'impro", spotify: "https://open.spotify.com/track/5XPUIUfwYn2prAhQGKqxOl", duree: 195 },
  // Fin
  { nom: "Un petit poisson, un petit oiseau / Milord", artiste: "Bande à Part", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/2h7HJLymV0pd9cqAZimtdP", duree: 142 },
  { nom: "Alors on danse", artiste: "The Lost Fingers", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/7uEa2FK7QdS97bJ7AULz7f", duree: 198 },
  { nom: "On n’est pas fatigué", artiste: "Collectif Métissé", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/2Mgfp4u97DehZHVyHhZiQ6", duree: 187 },
  { nom: "Dans Les Prisons De Nantes", artiste: "Nolwenn Leroy", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/0flWwplwzMfayANgfSjLqQ", duree: 168 },
  { nom: "Get Get Down", artiste: "Basada", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/6ivBrY7gcng5bLRQDHhtYs", duree: 168 },
  { nom: "Rap Das Armas", artiste: "Cidinho & Doca", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/4kTAZWEePzeH2E0R5GLFzI", duree: 290 },
  { nom: "Destination Calabria", artiste: "Alex Gaudino, Crystal Waters", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/7xGjLk5OML1LO4AE6anz2q", duree: 223 },
  { nom: "Kilt", artiste: "Celtik", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/6k5vGbyYdeNr8SVrnzWX8F", duree: 180 },
  { nom: "It's Raining Men", artiste: "Geri Halliwell", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/7q3qX7Ees3FZtRFJXWgPZs", duree: 254 },
  { nom: "Le téléfon", artiste: "Les Petites Canailles", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/2MB4IRElInmXNJYV6qckGP", duree: 165 },
  { nom: "Ça plane pour moi", artiste: "Guillaume Canet", onglet: "show", ligne: "Fin", spotify: "https://open.spotify.com/track/0loUWQgZNwsqvaK25twmzx", duree: 187 },

  // ---- Ambiances : sons en boucle ----
  // Onglet Totem : playlist « Totem » d'Aurore (1 titre au 12/12/2026)
  { nom: "Time To Dance", artiste: "The Shoes, ANTHONIN TERNANT", onglet: "totem", spotify: "https://open.spotify.com/track/3cOPHE0rv7550yTHIb344Z", duree: 196, mots: "totem danse" },
  { nom: "Métro", onglet: "ambiances", groupe: "Tes ambiances", fichier: "sons/metro.mp3", boucle: true, mots: "train rame souterrain quai ville" },
  { nom: "Usine", onglet: "ambiances", groupe: "Tes ambiances", fichier: "sons/usine.mp3", boucle: true, mots: "machine industrie atelier travail" },
  { nom: "Port de pêche", onglet: "ambiances", groupe: "Tes ambiances", fichier: "sons/port.mp3", boucle: true, mots: "mer bateau mouettes quai bord de mer" },
  { nom: "Travaux", onglet: "ambiances", groupe: "Tes ambiances", fichier: "sons/travaux.mp3", boucle: true, mots: "chantier marteau perceuse BTP" },
  { nom: "Pluie", onglet: "ambiances", groupe: "Sons de test", test: "pluie", boucle: true, mots: "orage averse météo" },

  // ---- Bruitages : sons courts (à venir : sonnerie de téléphone, annonce SNCF…) ----
  { nom: "Clap", onglet: "bruitages", groupe: "Sons de test", test: "clap", mots: "claquement mains coup" },
  { nom: "Sonnette", onglet: "bruitages", groupe: "Sons de test", test: "sonnette", mots: "porte entrée ding dong visiteur" },
  { nom: "Gong", onglet: "bruitages", groupe: "Sons de test", test: "gong", mots: "cloche fin signal" },
  { nom: "Bravos", onglet: "bruitages", groupe: "Sons de test", test: "bravos", mots: "applaudissements public foule" }
];
