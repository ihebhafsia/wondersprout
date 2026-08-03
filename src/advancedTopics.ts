import type { LearningTopic } from './types'

export const advancedTopics: LearningTopic[] = [
  {
    id: 'reading', title: 'Le sentier de la lecture', shortTitle: 'Lecture', emoji: '📖', color: '#4b75c9', pale: '#edf2ff',
    description: 'Lis des mots courts et relie-les aux bonnes images.',
    questions: [
      { prompt: 'Quel mot correspond à cette image ?', spokenPrompt: 'Regarde le petit animal. Quel mot signifie chat ?', scene: '🐱', hint: 'Le mot chat commence par les lettres C et H.', success: 'Bravo, tu as lu le mot chat !', answerId: 'chat', options: [{ id: 'chien', label: 'Chien', visual: 'chien', kind: 'text' }, { id: 'chat', label: 'Chat', visual: 'chat', kind: 'text' }, { id: 'lune', label: 'Lune', visual: 'lune', kind: 'text' }] },
      { prompt: 'Trouve le mot « lune ».', spokenPrompt: 'Quel mot est écrit lune ?', scene: '🌙', hint: 'Lune commence par la lettre L.', success: 'Oui, c’est le mot lune !', answerId: 'lune', options: [{ id: 'lune', label: 'Lune', visual: 'lune', kind: 'text' }, { id: 'soleil', label: 'Soleil', visual: 'soleil', kind: 'text' }, { id: 'livre', label: 'Livre', visual: 'livre', kind: 'text' }] },
      { prompt: 'Complète : « Voici ma… »', spokenPrompt: 'Regarde l’image et complète la phrase : Voici ma...', scene: '🏠', hint: 'C’est l’endroit où une famille habite.', success: 'Très bien : voici ma maison !', answerId: 'maison', options: [{ id: 'voiture', label: 'Voiture', visual: 'voiture', kind: 'text' }, { id: 'maison', label: 'Maison', visual: 'maison', kind: 'text' }, { id: 'forêt', label: 'Forêt', visual: 'forêt', kind: 'text' }] },
    ],
  },
  {
    id: 'addition', title: 'La prairie des additions', shortTitle: 'Additions', emoji: '➕', color: '#e18438', pale: '#fff2e6',
    description: 'Assemble de petites quantités et trouve le total.',
    questions: [
      { prompt: 'Combien font 1 + 1 ?', spokenPrompt: 'Un plus un, combien cela fait-il ?', scene: '1 + 1 = ?', hint: 'Compte un doigt, puis encore un doigt.', success: 'Exact ! Un plus un font deux.', answerId: '2', options: [{ id: '1', label: 'Un', visual: '1', kind: 'number' }, { id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '3', label: 'Trois', visual: '3', kind: 'number' }] },
      { prompt: 'Combien font 2 + 3 ?', spokenPrompt: 'Deux plus trois, combien cela fait-il ?', scene: '2 + 3 = ?', hint: 'Pars de deux, puis avance de trois : trois, quatre, cinq.', success: 'Bravo ! Deux plus trois font cinq.', answerId: '5', options: [{ id: '4', label: 'Quatre', visual: '4', kind: 'number' }, { id: '5', label: 'Cinq', visual: '5', kind: 'number' }, { id: '6', label: 'Six', visual: '6', kind: 'number' }] },
      { prompt: 'Combien font 4 + 2 ?', spokenPrompt: 'Quatre plus deux, combien cela fait-il ?', scene: '4 + 2 = ?', hint: 'Après quatre, compte encore cinq puis six.', success: 'Super ! Quatre plus deux font six.', answerId: '6', options: [{ id: '5', label: 'Cinq', visual: '5', kind: 'number' }, { id: '7', label: 'Sept', visual: '7', kind: 'number' }, { id: '6', label: 'Six', visual: '6', kind: 'number' }] },
    ],
  },
  {
    id: 'subtraction', title: 'La rivière des soustractions', shortTitle: 'Soustractions', emoji: '➖', color: '#397db5', pale: '#eaf5fc',
    description: 'Retire une quantité et découvre ce qu’il reste.',
    questions: [
      { prompt: 'Combien font 3 − 1 ?', spokenPrompt: 'Trois moins un, combien reste-t-il ?', scene: '3 − 1 = ?', hint: 'Montre trois doigts et baisse-en un.', success: 'Oui ! Il reste deux.', answerId: '2', options: [{ id: '1', label: 'Un', visual: '1', kind: 'number' }, { id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '3', label: 'Trois', visual: '3', kind: 'number' }] },
      { prompt: 'Combien font 5 − 2 ?', spokenPrompt: 'Cinq moins deux, combien reste-t-il ?', scene: '5 − 2 = ?', hint: 'Recule deux fois depuis cinq : quatre, puis trois.', success: 'Bravo ! Il reste trois.', answerId: '3', options: [{ id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }, { id: '3', label: 'Trois', visual: '3', kind: 'number' }] },
      { prompt: 'Combien font 7 − 3 ?', spokenPrompt: 'Sept moins trois, combien reste-t-il ?', scene: '7 − 3 = ?', hint: 'Recule depuis sept : six, cinq, quatre.', success: 'Exact ! Sept moins trois font quatre.', answerId: '4', options: [{ id: '3', label: 'Trois', visual: '3', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }, { id: '5', label: 'Cinq', visual: '5', kind: 'number' }] },
    ],
  },
  {
    id: 'time', title: 'L’horloge enchantée', shortTitle: 'Temps', emoji: '🕒', color: '#8261c9', pale: '#f2edff',
    description: 'Découvre les heures, les jours et les saisons.',
    questions: [
      { prompt: 'À quelle heure commence le matin ?', spokenPrompt: 'Quelle heure correspond au petit déjeuner du matin ?', scene: '🌅 🥣', hint: 'Le matin arrive avant midi.', success: 'Oui, huit heures est une heure du matin.', answerId: '8', options: [{ id: '8', label: '8 heures', visual: '8 h', kind: 'text' }, { id: '14', label: '14 heures', visual: '14 h', kind: 'text' }, { id: '20', label: '20 heures', visual: '20 h', kind: 'text' }] },
      { prompt: 'Quel jour vient après lundi ?', spokenPrompt: 'Dans la semaine, quel jour vient juste après lundi ?', scene: 'Lundi → ?', hint: 'La semaine commence par lundi, puis mardi.', success: 'Exact ! Mardi vient après lundi.', answerId: 'mardi', options: [{ id: 'dimanche', label: 'Dimanche', visual: 'dimanche', kind: 'text' }, { id: 'mardi', label: 'Mardi', visual: 'mardi', kind: 'text' }, { id: 'vendredi', label: 'Vendredi', visual: 'vendredi', kind: 'text' }] },
      { prompt: 'Quelle saison vient après le printemps ?', spokenPrompt: 'Quelle saison arrive après le printemps ?', scene: '🌷 → ?', hint: 'Après les fleurs du printemps vient la saison la plus chaude.', success: 'Oui ! L’été vient après le printemps.', answerId: 'été', options: [{ id: 'hiver', label: 'Hiver', visual: 'hiver', kind: 'text' }, { id: 'automne', label: 'Automne', visual: 'automne', kind: 'text' }, { id: 'été', label: 'Été', visual: 'été', kind: 'text' }] },
    ],
  },
  {
    id: 'multiplication', title: 'La ruche des multiplications', shortTitle: 'Multiplication', emoji: '✖️', color: '#d69323', pale: '#fff5d9',
    description: 'Découvre les groupes égaux et les premières tables.',
    questions: [
      { prompt: 'Combien font 2 × 2 ?', spokenPrompt: 'Deux fois deux, combien cela fait-il ?', scene: '2 × 2 = ?', hint: 'Deux groupes de deux donnent deux plus deux.', success: 'Bravo ! Deux fois deux font quatre.', answerId: '4', options: [{ id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }, { id: '6', label: 'Six', visual: '6', kind: 'number' }] },
      { prompt: 'Combien font 3 × 2 ?', spokenPrompt: 'Trois fois deux, combien cela fait-il ?', scene: '3 × 2 = ?', hint: 'Additionne deux, plus deux, plus deux.', success: 'Exact ! Trois fois deux font six.', answerId: '6', options: [{ id: '5', label: 'Cinq', visual: '5', kind: 'number' }, { id: '6', label: 'Six', visual: '6', kind: 'number' }, { id: '8', label: 'Huit', visual: '8', kind: 'number' }] },
      { prompt: 'Combien font 5 × 2 ?', spokenPrompt: 'Cinq fois deux, combien cela fait-il ?', scene: '5 × 2 = ?', hint: 'Compte de deux en deux : deux, quatre, six, huit, dix.', success: 'Super ! Cinq fois deux font dix.', answerId: '10', options: [{ id: '8', label: 'Huit', visual: '8', kind: 'number' }, { id: '12', label: 'Douze', visual: '12', kind: 'number' }, { id: '10', label: 'Dix', visual: '10', kind: 'number' }] },
    ],
  },
  {
    id: 'logic', title: 'Le laboratoire de logique', shortTitle: 'Logique', emoji: '🧩', color: '#6c59bd', pale: '#f0edff',
    description: 'Observe des suites, compare et trouve la règle.',
    questions: [
      { prompt: 'Quelle forme vient ensuite ?', spokenPrompt: 'Cercle, triangle, cercle, triangle. Quelle forme vient ensuite ?', scene: '🔵 🔺 🔵 🔺 ?', hint: 'Les deux formes se répètent chacune à leur tour.', success: 'Bien observé ! Le cercle vient ensuite.', answerId: 'circle', options: [{ id: 'square', label: 'Carré', visual: 'square', kind: 'shape' }, { id: 'circle', label: 'Cercle', visual: 'circle', kind: 'shape' }, { id: 'triangle', label: 'Triangle', visual: 'triangle', kind: 'shape' }] },
      { prompt: 'Quel nombre vient ensuite ?', spokenPrompt: 'Deux, quatre, six. Quel nombre vient ensuite ?', scene: '2 · 4 · 6 · ?', hint: 'La suite avance de deux en deux.', success: 'Exact ! Après six vient huit.', answerId: '8', options: [{ id: '7', label: 'Sept', visual: '7', kind: 'number' }, { id: '10', label: 'Dix', visual: '10', kind: 'number' }, { id: '8', label: 'Huit', visual: '8', kind: 'number' }] },
      { prompt: 'Quel animal est différent ?', spokenPrompt: 'Quel animal ne peut pas voler ?', scene: 'Trouve l’intrus', hint: 'L’un de ces animaux est très grand et marche sur terre.', success: 'Oui ! L’éléphant ne vole pas.', answerId: 'elephant', options: [{ id: 'bird', label: 'Oiseau', visual: '🐦', kind: 'emoji' }, { id: 'elephant', label: 'Éléphant', visual: '🐘', kind: 'emoji' }, { id: 'butterfly', label: 'Papillon', visual: '🦋', kind: 'emoji' }] },
    ],
  },
  {
    id: 'science', title: 'Le jardin des sciences', shortTitle: 'Sciences', emoji: '🔬', color: '#3b9a70', pale: '#e9f8f0',
    description: 'Explore la nature, la matière et notre planète.',
    questions: [
      { prompt: 'De quoi une plante a-t-elle besoin ?', spokenPrompt: 'De quoi une plante a-t-elle besoin pour pousser ?', scene: '🌱', hint: 'Les racines absorbent ce liquide dans la terre.', success: 'Oui ! Une plante a besoin d’eau.', answerId: 'water', options: [{ id: 'stone', label: 'Pierre', visual: '🪨', kind: 'emoji' }, { id: 'water', label: 'Eau', visual: '💧', kind: 'emoji' }, { id: 'toy', label: 'Jouet', visual: '🧸', kind: 'emoji' }] },
      { prompt: 'Que devient l’eau quand elle gèle ?', spokenPrompt: 'Quand l’eau devient très froide et gèle, que devient-elle ?', scene: '💧 + ❄️ = ?', hint: 'C’est solide, froid et parfois transparent.', success: 'Exact ! L’eau gelée devient de la glace.', answerId: 'ice', options: [{ id: 'steam', label: 'Vapeur', visual: '☁️', kind: 'emoji' }, { id: 'ice', label: 'Glace', visual: '🧊', kind: 'emoji' }, { id: 'sand', label: 'Sable', visual: '🏖️', kind: 'emoji' }] },
      { prompt: 'Sur quelle planète vivons-nous ?', spokenPrompt: 'Comment s’appelle la planète sur laquelle nous vivons ?', scene: '🌍', hint: 'Son nom commence par la lettre T.', success: 'Bravo ! Nous vivons sur la Terre.', answerId: 'earth', options: [{ id: 'mars', label: 'Mars', visual: 'Mars', kind: 'text' }, { id: 'earth', label: 'Terre', visual: 'Terre', kind: 'text' }, { id: 'saturn', label: 'Saturne', visual: 'Saturne', kind: 'text' }] },
    ],
  },
  {
    id: 'grammar', title: 'La bibliothèque de grammaire', shortTitle: 'Grammaire', emoji: '✍️', color: '#b05d92', pale: '#fcedf7',
    description: 'Reconnais les noms, les verbes et les adjectifs.',
    questions: [
      { prompt: 'Quel est le pluriel de « un chat » ?', spokenPrompt: 'Comment dit-on un chat quand il y en a plusieurs ?', scene: 'un chat → des…', hint: 'Au pluriel, on ajoute souvent la lettre S.', success: 'Très bien ! On dit des chats.', answerId: 'chats', options: [{ id: 'chats', label: 'Chats', visual: 'chats', kind: 'text' }, { id: 'chates', label: 'Chates', visual: 'chates', kind: 'text' }, { id: 'chat', label: 'Chat', visual: 'chat', kind: 'text' }] },
      { prompt: 'Quel est le verbe ?', spokenPrompt: 'Dans la phrase Lina mange une pomme, quel mot est le verbe ?', scene: 'Lina mange une pomme.', hint: 'Le verbe indique ce que fait Lina.', success: 'Exact ! Mange est le verbe.', answerId: 'mange', options: [{ id: 'lina', label: 'Lina', visual: 'Lina', kind: 'text' }, { id: 'pomme', label: 'Pomme', visual: 'pomme', kind: 'text' }, { id: 'mange', label: 'Mange', visual: 'mange', kind: 'text' }] },
      { prompt: 'Quel est l’adjectif ?', spokenPrompt: 'Dans le groupe un grand arbre, quel mot décrit l’arbre ?', scene: 'un grand arbre', hint: 'Ce mot nous dit comment est l’arbre.', success: 'Bravo ! Grand est l’adjectif.', answerId: 'grand', options: [{ id: 'un', label: 'Un', visual: 'un', kind: 'text' }, { id: 'grand', label: 'Grand', visual: 'grand', kind: 'text' }, { id: 'arbre', label: 'Arbre', visual: 'arbre', kind: 'text' }] },
    ],
  },
  {
    id: 'division', title: 'Le partage équitable', shortTitle: 'Division', emoji: '➗', color: '#e06b55', pale: '#fff0ec',
    description: 'Partage des quantités en groupes égaux.',
    questions: [
      { prompt: 'Combien font 6 ÷ 2 ?', spokenPrompt: 'Six partagé en deux groupes égaux, combien y a-t-il dans chaque groupe ?', scene: '6 ÷ 2 = ?', hint: 'Trois plus trois font six.', success: 'Exact ! Six divisé par deux font trois.', answerId: '3', options: [{ id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '3', label: 'Trois', visual: '3', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }] },
      { prompt: 'Combien font 8 ÷ 4 ?', spokenPrompt: 'Huit partagé en quatre groupes égaux, combien y a-t-il dans chaque groupe ?', scene: '8 ÷ 4 = ?', hint: 'Deux, quatre, six, huit : il y a quatre groupes de deux.', success: 'Bravo ! Huit divisé par quatre font deux.', answerId: '2', options: [{ id: '4', label: 'Quatre', visual: '4', kind: 'number' }, { id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '3', label: 'Trois', visual: '3', kind: 'number' }] },
      { prompt: 'Combien font 12 ÷ 3 ?', spokenPrompt: 'Douze partagé en trois groupes égaux, combien y a-t-il dans chaque groupe ?', scene: '12 ÷ 3 = ?', hint: 'Quatre plus quatre plus quatre font douze.', success: 'Super ! Douze divisé par trois font quatre.', answerId: '4', options: [{ id: '3', label: 'Trois', visual: '3', kind: 'number' }, { id: '6', label: 'Six', visual: '6', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }] },
    ],
  },
  {
    id: 'geography', title: 'Le grand voyage', shortTitle: 'Géographie', emoji: '🗺️', color: '#3488a4', pale: '#e9f6fa',
    description: 'Découvre les pays, les continents et les océans.',
    questions: [
      { prompt: 'Quelle est la capitale de la France ?', spokenPrompt: 'Quelle ville est la capitale de la France ?', scene: '🇫🇷', hint: 'On y trouve la tour Eiffel.', success: 'Oui ! Paris est la capitale de la France.', answerId: 'paris', options: [{ id: 'lyon', label: 'Lyon', visual: 'Lyon', kind: 'text' }, { id: 'paris', label: 'Paris', visual: 'Paris', kind: 'text' }, { id: 'nice', label: 'Nice', visual: 'Nice', kind: 'text' }] },
      { prompt: 'Sur quel continent se trouve la Tunisie ?', spokenPrompt: 'Sur quel continent se trouve la Tunisie ?', scene: '🇹🇳', hint: 'La Tunisie se trouve au nord de ce continent.', success: 'Exact ! La Tunisie se trouve en Afrique.', answerId: 'africa', options: [{ id: 'europe', label: 'Europe', visual: 'Europe', kind: 'text' }, { id: 'asia', label: 'Asie', visual: 'Asie', kind: 'text' }, { id: 'africa', label: 'Afrique', visual: 'Afrique', kind: 'text' }] },
      { prompt: 'Quel est le plus grand océan ?', spokenPrompt: 'Comment s’appelle le plus grand océan de la planète ?', scene: '🌊', hint: 'Son nom commence par la lettre P.', success: 'Bravo ! C’est l’océan Pacifique.', answerId: 'pacific', options: [{ id: 'atlantic', label: 'Atlantique', visual: 'Atlantique', kind: 'text' }, { id: 'pacific', label: 'Pacifique', visual: 'Pacifique', kind: 'text' }, { id: 'indian', label: 'Indien', visual: 'Indien', kind: 'text' }] },
    ],
  },
  {
    id: 'fractions', title: 'La cuisine des fractions', shortTitle: 'Fractions', emoji: '🍕', color: '#d56c3b', pale: '#fff0e8',
    description: 'Partage des formes et reconnais les fractions simples.',
    questions: [
      { prompt: 'Quelle fraction représente la moitié ?', spokenPrompt: 'Quelle fraction signifie une partie sur deux ?', scene: '🍕 moitié', hint: 'La moitié, c’est une part parmi deux parts égales.', success: 'Exact ! La moitié s’écrit un demi.', answerId: '1/2', options: [{ id: '1/2', label: 'Un demi', visual: '1/2', kind: 'text' }, { id: '1/3', label: 'Un tiers', visual: '1/3', kind: 'text' }, { id: '1/4', label: 'Un quart', visual: '1/4', kind: 'text' }] },
      { prompt: 'Quelle fraction représente un quart ?', spokenPrompt: 'Quelle fraction signifie une partie sur quatre ?', scene: '1 part sur 4', hint: 'Le nombre quatre doit être sous la barre.', success: 'Bravo ! Un quart s’écrit un sur quatre.', answerId: '1/4', options: [{ id: '4/1', label: 'Quatre sur un', visual: '4/1', kind: 'text' }, { id: '1/4', label: 'Un quart', visual: '1/4', kind: 'text' }, { id: '1/2', label: 'Un demi', visual: '1/2', kind: 'text' }] },
      { prompt: 'Trois parts sur quatre s’écrivent…', spokenPrompt: 'Comment écrit-on trois parts prises parmi quatre parts égales ?', scene: '● ● ● ○', hint: 'Trois est au-dessus et quatre est en dessous.', success: 'Très bien ! Cela s’écrit trois quarts.', answerId: '3/4', options: [{ id: '3/4', label: 'Trois quarts', visual: '3/4', kind: 'text' }, { id: '4/3', label: 'Quatre tiers', visual: '4/3', kind: 'text' }, { id: '2/4', label: 'Deux quarts', visual: '2/4', kind: 'text' }] },
    ],
  },
  {
    id: 'geometry', title: 'L’atelier de géométrie', shortTitle: 'Géométrie', emoji: '📐', color: '#6e64c7', pale: '#f0efff',
    description: 'Étudie les côtés, les angles et les périmètres.',
    questions: [
      { prompt: 'Combien de côtés a un triangle ?', spokenPrompt: 'Combien de côtés possède un triangle ?', scene: '🔺', hint: 'Fais le tour de la forme et compte chaque ligne.', success: 'Exact ! Un triangle a trois côtés.', answerId: '3', options: [{ id: '3', label: 'Trois', visual: '3', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }, { id: '5', label: 'Cinq', visual: '5', kind: 'number' }] },
      { prompt: 'Combien d’angles droits a un rectangle ?', spokenPrompt: 'Combien d’angles droits possède un rectangle ?', scene: '▭', hint: 'Regarde chacun de ses quatre coins.', success: 'Bravo ! Un rectangle a quatre angles droits.', answerId: '4', options: [{ id: '2', label: 'Deux', visual: '2', kind: 'number' }, { id: '3', label: 'Trois', visual: '3', kind: 'number' }, { id: '4', label: 'Quatre', visual: '4', kind: 'number' }] },
      { prompt: 'Quel est le périmètre de ce carré ?', spokenPrompt: 'Un carré a quatre côtés de trois centimètres. Quel est son périmètre ?', scene: '□ côté = 3 cm', hint: 'Additionne trois quatre fois.', success: 'Exact ! Le périmètre est douze centimètres.', answerId: '12', options: [{ id: '9', label: 'Neuf centimètres', visual: '9', kind: 'number' }, { id: '12', label: 'Douze centimètres', visual: '12', kind: 'number' }, { id: '6', label: 'Six centimètres', visual: '6', kind: 'number' }] },
    ],
  },
  {
    id: 'history', title: 'La machine à remonter le temps', shortTitle: 'Histoire', emoji: '🏺', color: '#9b6b43', pale: '#f8efe6',
    description: 'Découvre les grandes périodes et les civilisations.',
    questions: [
      { prompt: 'Comment appelle-t-on la période avant l’écriture ?', spokenPrompt: 'Comment appelle-t-on la très longue période avant l’invention de l’écriture ?', scene: '🪨 🔥', hint: 'Son nom commence par pré et se termine par histoire.', success: 'Exact ! C’est la Préhistoire.', answerId: 'prehistory', options: [{ id: 'antiquity', label: 'Antiquité', visual: 'Antiquité', kind: 'text' }, { id: 'prehistory', label: 'Préhistoire', visual: 'Préhistoire', kind: 'text' }, { id: 'middleages', label: 'Moyen Âge', visual: 'Moyen Âge', kind: 'text' }] },
      { prompt: 'Qui a construit les grandes pyramides ?', spokenPrompt: 'Quelle civilisation a construit les grandes pyramides de Gizeh ?', scene: '🔺 🏜️', hint: 'Cette civilisation vivait le long du Nil.', success: 'Bravo ! Les anciens Égyptiens ont construit les pyramides.', answerId: 'egyptians', options: [{ id: 'romans', label: 'Romains', visual: 'Romains', kind: 'text' }, { id: 'vikings', label: 'Vikings', visual: 'Vikings', kind: 'text' }, { id: 'egyptians', label: 'Égyptiens', visual: 'Égyptiens', kind: 'text' }] },
      { prompt: 'Combien d’années compte un siècle ?', spokenPrompt: 'Combien d’années y a-t-il dans un siècle ?', scene: '1 siècle = ? ans', hint: 'Un siècle contient dix dizaines d’années.', success: 'Exact ! Un siècle compte cent ans.', answerId: '100', options: [{ id: '10', label: 'Dix ans', visual: '10', kind: 'number' }, { id: '50', label: 'Cinquante ans', visual: '50', kind: 'number' }, { id: '100', label: 'Cent ans', visual: '100', kind: 'number' }] },
    ],
  },
]
