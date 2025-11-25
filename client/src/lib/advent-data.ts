export interface DayContent {
  day: number;
  title: string;
  reading: string;
  verse: string;
  meditation: string;
  gesture: string;
  bibleLink: string;
  keyUnderstanding?: string;
  goFurther?: string;
}

export const adventData: DayContent[] = [
  {
    day: 1,
    title: "Réveille-toi",
    reading: "Romains 13:11",
    verse: "« Cela importe d'autant plus que vous savez en quel temps nous sommes : c'est l'heure de vous réveiller enfin du sommeil, car maintenant le salut est plus près de nous que lorsque nous avons cru. »",
    meditation: "Le sommeil spirituel, c'est quand tu fonctionnes sans conscience : boulot, stress, habitudes. L'Avent te demande d'ouvrir les yeux, doucement.",
    gesture: "Commence la journée par 2 minutes immobiles. Respire. Dis : « Seigneur, réveille ma vie. »",
    bibleLink: "https://www.aelf.org/bible/Rm/13",
    keyUnderstanding: "Paul parle d'un réveil intérieur : sortir du pilotage automatique, redevenir attentif à Dieu. C'est un appel à sortir d'une vie dispersée.",
    goFurther: "Demande-toi : qu'est-ce qui anesthésie ton cœur ces derniers temps ?"
  },
  {
    day: 2,
    title: "Prépare un lieu",
    reading: "Ésaïe 40:3",
    verse: "« Une voix crie : Préparez au désert le chemin de l'Éternel, aplanissez dans les lieux arides une route pour notre Dieu. »",
    meditation: "Préparer le chemin, ce n'est pas « être parfait ». C'est juste enlever un obstacle, même petit.",
    gesture: "Range un coin (bureau, table, voiture). Un espace extérieur qui symbolise un espace intérieur.",
    bibleLink: "https://www.aelf.org/bible/Is/40",
    keyUnderstanding: "Ce texte annonce Jean-Baptiste, mais il parle à chacun : Dieu ne force jamais l'entrée, il attend qu'on dégage un espace.",
    goFurther: "Quel « obstacle » en toi mériterait d'être adouci, même un peu ?"
  },
  {
    day: 3,
    title: "Dieu se fait proche",
    reading: "Deutéronome 30:14",
    verse: "« C'est une chose bien proche de toi, que cette parole, dans ta bouche et dans ton cœur, afin que tu la mettes en pratique. »",
    meditation: "La présence de Dieu n'arrive pas avec des éclairs. Elle se glisse dans la routine.",
    gesture: "Envoie un message sincère à quelqu'un oublié. Un acte de proximité comme Dieu le fait avec toi.",
    bibleLink: "https://www.aelf.org/bible/Dt/30",
    keyUnderstanding: "Moïse rappelle que Dieu n'est pas « là-bas », inatteignable. Il est proche, presque intime.",
    goFurther: "Demande : où est-ce que j'ai senti la proximité de Dieu dans ma semaine ?"
  },
  {
    day: 4,
    title: "La paix commence par toi",
    reading: "Matthieu 5:9",
    verse: "« Heureux ceux qui procurent la paix, car ils seront appelés fils de Dieu ! »",
    meditation: "La paix, ça commence dans ta manière de répondre, de respirer, de ne pas nourrir la rancœur.",
    gesture: "Fais un pas vers une personne avec qui c'est tendu. Même minuscule.",
    bibleLink: "https://www.aelf.org/bible/Mt/5",
    keyUnderstanding: "Jésus ne parle pas de « gardiens » de paix, mais d'artisans. Quelque chose de fabriqué, travaillé.",
    goFurther: "Qu'est-ce qui, en toi, déclenche le conflit plutôt que la paix ?"
  },
  {
    day: 5,
    title: "Dieu passe par le fragile",
    reading: "Ésaïe 11:1",
    verse: "« Puis un rameau sortira du tronc d'Isaï, et un rejeton naîtra de ses racines. »",
    meditation: "Ce que tu considères comme une faiblesse peut devenir un lieu de renaissance.",
    gesture: "Écris une fragilité et offre-la à Dieu, sans discours.",
    bibleLink: "https://www.aelf.org/bible/Is/11",
    keyUnderstanding: "Le Messie ne vient pas d'un arbre solide, mais d'un tronc « coupé ». Dieu aime repartir du cassé.",
    goFurther: "Demande : quelle force pourrait émerger de ce qui me fait peur ?"
  },
  {
    day: 6,
    title: "Ne crains pas",
    reading: "Luc 1:30",
    verse: "« L'ange lui dit : Ne crains point, Marie ; car tu as trouvé grâce devant Dieu. »",
    meditation: "La peur n'est pas une faute. C'est une humanité que Dieu rejoint.",
    gesture: "Fais aujourd'hui un micro-acte de courage que tu repousses.",
    bibleLink: "https://www.aelf.org/bible/Lc/1",
    keyUnderstanding: "Chaque fois que Dieu se manifeste, il commence par rassurer. Il sait que notre premier réflexe, c'est la peur.",
    goFurther: "Quelle peur t'empêche d'avancer en ce moment ?"
  },
  {
    day: 7,
    title: "La joie est une décision",
    reading: "Philippiens 4:4",
    verse: "« Réjouissez-vous toujours dans le Seigneur ; je le répète, réjouissez-vous. »",
    meditation: "La joie chrétienne, c'est ajuster ton regard : voir la grâce dans le simple.",
    gesture: "Note 3 joies du jour (odeur, paysage, sourire…).",
    bibleLink: "https://www.aelf.org/bible/Ph/4",
    keyUnderstanding: "Paul écrit ça… en prison. Sa joie ne dépend pas de ses circonstances.",
    goFurther: "Quelles petites joies négliges-tu par fatigue ou distraction ?"
  },
  {
    day: 8,
    title: "Dieu visite les humbles",
    reading: "Luc 1:46-48",
    verse: "« Et Marie dit :\nMon âme exalte le Seigneur,\nEt mon esprit se réjouit en Dieu, mon Sauveur,\nParce qu'il a jeté les yeux sur la bassesse de sa servante.\nCar voici, désormais toutes les générations me diront bienheureuse. »",
    meditation: "L'orgueil est une carapace. L'humilité ouvre un accès.",
    gesture: "Un service discret, non annoncé.",
    bibleLink: "https://www.aelf.org/bible/Lc/1",
    keyUnderstanding: "Marie se sait petite mais aimée. L'humilité = vérité.",
    goFurther: "Y a-t-il un domaine où tu joues un rôle, au lieu de rester vrai ?"
  },
  {
    day: 9,
    title: "Patience",
    reading: "Jacques 5:7",
    verse: "« Soyez donc patients, frères, jusqu'à l'avènement du Seigneur. Voici, le laboureur attend le précieux fruit de la terre, prenant patience à son égard, jusqu'à ce qu'il ait reçu les premières et les dernières pluies. »",
    meditation: "Dieu n'agit pas selon le rythme de la productivité moderne.",
    gesture: "Fais une action lentement : marche, vaisselle, repas.",
    bibleLink: "https://www.aelf.org/bible/Jc/5",
    keyUnderstanding: "Le blé pousse sans bruit. La vie intérieure aussi.",
    goFurther: "Où est-ce que tu voudrais aller trop vite ?"
  },
  {
    day: 10,
    title: "Convertis ton regard",
    reading: "Marc 1:15",
    verse: "« Il disait : Le temps est accompli, et le royaume de Dieu est proche. Repentez-vous, et croyez à la bonne nouvelle. »",
    meditation: "Ce n'est pas changer de personnalité, mais de posture.",
    gesture: "Coupe 15 minutes de réseaux. Laisse ton attention se reposer.",
    bibleLink: "https://www.aelf.org/bible/Mc/1",
    keyUnderstanding: "Conversion = retourner son cœur. Regarder dans la bonne direction.",
    goFurther: "Où ton regard est-il trop dispersé ?"
  },
  {
    day: 11,
    title: "La lumière dans l'ombre",
    reading: "Ésaïe 9:1",
    verse: "« Le peuple qui marchait dans les ténèbres voit une grande lumière ; sur ceux qui habitaient le pays de l'ombre de la mort une lumière resplendit. »",
    meditation: "Dieu allume des petites flammes, souvent invisibles au début.",
    gesture: "Allume une bougie ce soir et nomme une zone sombre à confier.",
    bibleLink: "https://www.aelf.org/bible/Is/9",
    keyUnderstanding: "La lumière ne nie pas les ténèbres. Elle les traverse.",
    goFurther: "Quelle ombre attire ton attention en ce moment ?"
  },
  {
    day: 12,
    title: "Choisis l'espérance",
    reading: "Romains 15:13",
    verse: "« Que le Dieu de l'espérance vous remplisse de toute joie et de toute paix dans la foi, pour que vous abondiez en espérance, par la puissance du Saint-Esprit ! »",
    meditation: "Espérer, c'est tenir que Dieu n'a pas fini son œuvre.",
    gesture: "Écris une parole d'espérance pour ton année à venir.",
    bibleLink: "https://www.aelf.org/bible/Rm/15",
    keyUnderstanding: "L'espérance est un don, mais aussi une décision intérieure.",
    goFurther: "Sur quoi as-tu secrètement renoncé ?"
  },
  {
    day: 13,
    title: "Soyez prêts",
    reading: "Luc 12:35",
    verse: "« Que vos reins soient ceints, et vos lampes allumées. »",
    meditation: "Dieu passe souvent quand on n'y pense pas.",
    gesture: "Geste gratuit : sourire, aide, générosité improvisée.",
    bibleLink: "https://www.aelf.org/bible/Lc/12",
    keyUnderstanding: "Veiller = vigilance douce, disponibilité intérieure.",
    goFurther: "Qu'est-ce qui éteint ta « lampe intérieure » ?"
  },
  {
    day: 14,
    title: "Dieu dans le quotidien",
    reading: "Matthieu 25:35-40",
    verse: "« Car j'ai eu faim, et vous m'avez donné à manger ; j'ai eu soif, et vous m'avez donné à boire ; j'étais étranger, et vous m'avez recueilli ;\nj'étais nu, et vous m'avez vêtu ; j'étais malade, et vous m'avez visité ; j'étais en prison, et vous êtes venus vers moi.\n\nLes justes lui répondront : Seigneur, quand t'avons-nous vu avoir faim, et t'avons-nous donné à manger ; ou avoir soif, et t'avons-nous donné à boire ?\nQuand t'avons-nous vu étranger, et t'avons-nous recueilli ; ou nu, et t'avons-nous vêtu ?\nQuand t'avons-nous vu malade, ou en prison, et sommes-nous allés vers toi ?\n\nEt le roi leur répondra : Je vous le dis en vérité, toutes les fois que vous avez fait ces choses à l'un de ces plus petits de mes frères, c'est à moi que vous les avez faites. »",
    meditation: "Chaque visage peut révéler Dieu.",
    gesture: "Appelle quelqu'un de seul. Donne du temps vrai.",
    bibleLink: "https://www.aelf.org/bible/Mt/25",
    keyUnderstanding: "Le Christ se cache dans ceux qu'on néglige.",
    goFurther: "Quelle personne fragilisée se tient près de toi sans que tu la voies ?"
  },
  {
    day: 15,
    title: "Le silence parle",
    reading: "1 Rois 19:11-13",
    verse: "« L'Éternel dit : Sors, et tiens-toi dans la montagne devant l'Éternel. Et voici, l'Éternel passa, et devant l'Éternel il y eut un vent fort et violent qui déchirait les montagnes et brisait les rochers : l'Éternel n'était pas dans le vent.\n\nEt après le vent, un tremblement de terre : l'Éternel n'était pas dans le tremblement de terre.\n\nEt après le tremblement de terre, un feu : l'Éternel n'était pas dans le feu.\n\nEt après le feu, un murmure doux et léger.\n\nQuand Élie l'entendit, il s'enveloppa le visage de son manteau, sortit et se tint à l'entrée de la caverne. Et voici, une voix lui fit entendre ces paroles… »",
    meditation: "Le silence n'est pas vide : il est habité.",
    gesture: "5 minutes de silence total.",
    bibleLink: "https://www.aelf.org/bible/1R/19",
    keyUnderstanding: "Élie découvre que Dieu n'est pas dans les démonstrations de force.",
    goFurther: "Qu'est-ce qui te fait peur dans le silence ?"
  },
  {
    day: 16,
    title: "L'amour comme point de départ",
    reading: "1 Corinthiens 13:4-7",
    verse: "« La charité est patiente, elle est pleine de bonté ; la charité n'est point envieuse ; la charité ne se vante point, elle ne s'enfle point d'orgueil,\nelle ne fait rien de malhonnête, elle ne cherche point son intérêt, elle ne s'irrite point, elle ne soupçonne point le mal,\nelle ne se réjouit point de l'injustice, mais elle se réjouit de la vérité ;\nelle excuse tout, elle croit tout, elle espère tout, elle supporte tout. »",
    meditation: "Avant de « ressentir », tu peux « choisir ».",
    gesture: "Envoie un vrai mot d'encouragement, personnalisé.",
    bibleLink: "https://www.aelf.org/bible/1Co/13",
    keyUnderstanding: "Paul décrit l'amour comme un style, pas une émotion.",
    goFurther: "Quelle personne a besoin de ton amour actif ?"
  },
  {
    day: 17,
    title: "Accueillir au lieu de contrôler",
    reading: "Luc 1:38",
    verse: "« Marie dit : Je suis la servante du Seigneur ; qu'il me soit fait selon ta parole ! Et l'ange la quitta. »",
    meditation: "Lâcher prise n'est pas renoncer : c'est faire confiance.",
    gesture: "Confie une situation à Dieu par une phrase simple.",
    bibleLink: "https://www.aelf.org/bible/Lc/1",
    keyUnderstanding: "Le « oui » de Marie est courageux et conscient.",
    goFurther: "Où cherches-tu trop à tout maîtriser ?"
  },
  {
    day: 18,
    title: "Marcher avec confiance",
    reading: "Psaume 23",
    verse: "« L'Éternel est mon berger : je ne manquerai de rien.\nIl me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.\nIl restaure mon âme ; il me conduit dans les sentiers de la justice, à cause de son nom.\nQuand je marche dans la vallée de l'ombre de la mort, je ne crains aucun mal, car tu es avec moi : ta houlette et ton bâton me rassurent.\nTu dresses devant moi une table, en face de mes adversaires ; tu oins d'huile ma tête, et ma coupe déborde.\nOui, le bonheur et la grâce m'accompagneront tous les jours de ma vie, et j'habiterai dans la maison de l'Éternel jusqu'à la fin de mes jours. »",
    meditation: "Dieu accompagne même ce que tu comprends mal.",
    gesture: "Une marche de 5-10 min en parlant intérieurement à Dieu.",
    bibleLink: "https://www.aelf.org/bible/Ps/23",
    keyUnderstanding: "Un psaume de confiance dans la traversée, pas dans le confort.",
    goFurther: "Où as-tu peur d'avancer seul ?"
  },
  {
    day: 19,
    title: "Donner du sens",
    reading: "Jean 1:1-5",
    verse: "« Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.\nElle était au commencement avec Dieu.\nToutes choses ont été faites par elle, et rien de ce qui a été fait n'a été fait sans elle.\nEn elle était la vie, et la vie était la lumière des hommes.\nLa lumière luit dans les ténèbres, et les ténèbres ne l'ont point reçue. »",
    meditation: "Dieu donne cohérence à ce qui te semble dispersé.",
    gesture: "Liste ce qui donne du sens aujourd'hui.",
    bibleLink: "https://www.aelf.org/bible/Jn/1",
    keyUnderstanding: "Le Logos = ce qui ordonne, éclaire, unifie ta vie.",
    goFurther: "Qu'est-ce qui manque de sens dans ta vie actuelle ?"
  },
  {
    day: 20,
    title: "Veiller",
    reading: "Marc 13:33",
    verse: "« Prenez garde, veillez et priez ; car vous ne savez quand ce temps viendra. »",
    meditation: "Veiller = vivre éveillé, pas survivre.",
    gesture: "Réalise un examen de ta journée ce soir.",
    bibleLink: "https://www.aelf.org/bible/Mc/13",
    keyUnderstanding: "Une vigilance intérieure, pas une paranoïa spirituelle.",
    goFurther: "Quels moments t'ont échappé aujourd'hui ?"
  },
  {
    day: 21,
    title: "La vérité libère",
    reading: "Jean 8:32",
    verse: "« Vous connaîtrez la vérité, et la vérité vous affranchira. »",
    meditation: "La fuite fatigue. La vérité ouvre l'espace intérieur.",
    gesture: "Envoie un message / fais un acte qui met « de l'ordre ».",
    bibleLink: "https://www.aelf.org/bible/Jn/8",
    keyUnderstanding: "La vérité n'est pas une arme, mais une lumière.",
    goFurther: "Quelle vérité attends-tu depuis trop longtemps ?"
  },
  {
    day: 22,
    title: "Dieu vient dans la simplicité",
    reading: "Luc 2:7",
    verse: "« Et elle enfanta son fils premier-né ; elle l'emmaillota, et le coucha dans une crèche, parce qu'il n'y avait pas de place pour eux dans l'hôtellerie. »",
    meditation: "Simplifier, c'est accueillir.",
    gesture: "Simplifie volontairement une chose dans ta journée.",
    bibleLink: "https://www.aelf.org/bible/Lc/2",
    keyUnderstanding: "Dieu choisit les lieux pauvres pour dire l'essentiel.",
    goFurther: "Qu'est-ce qui alourdit inutilement ta vie ?"
  },
  {
    day: 23,
    title: "L'attente devient accueil",
    reading: "Luc 2:10-11",
    verse: "« Mais l'ange leur dit : Ne craignez point ; car je vous annonce une bonne nouvelle, qui sera pour tout le peuple le sujet d'une grande joie :\nc'est qu'aujourd'hui, dans la ville de David, il vous est né un Sauveur, qui est le Christ, le Seigneur. »",
    meditation: "L'attente touche à son accomplissement.",
    gesture: "Prépare un petit coin prière chez toi.",
    bibleLink: "https://www.aelf.org/bible/Lc/2",
    keyUnderstanding: "La joie n'est pas fabriquée, elle est annoncée.",
    goFurther: "Que veux-tu accueillir vraiment à Noël ?"
  },
  {
    day: 24,
    title: "Dieu se fait enfant",
    reading: "Jean 1:14",
    verse: "« Et la Parole a été faite chair, et elle a habité parmi nous, pleine de grâce et de vérité ; et nous avons contemplé sa gloire, une gloire comme la gloire du Fils unique venu du Père. »",
    meditation: "Il vient non pour juger, mais pour habiter ta vie telle qu'elle est.",
    gesture: "Prie simplement : « Seigneur Jésus, viens naître dans ma vie. »",
    bibleLink: "https://www.aelf.org/bible/Jn/1",
    keyUnderstanding: "Le cœur du christianisme : Dieu devient proche, vulnérable, accessible.",
    goFurther: "Quelles zones de ta vie ont besoin de cette naissance ?"
  }
];
