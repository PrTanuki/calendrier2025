import ornamentImg from '@assets/generated_images/flat_vector_red_christmas_ornament_on_pink_background.png';
import treeImg from '@assets/generated_images/flat_vector_green_christmas_tree_on_orange_background.png';
import sweaterImg from '@assets/generated_images/flat_vector_red_christmas_sweater_on_white_background.png';
import snowflakeImg from '@assets/generated_images/flat_vector_snowflake_on_red_background.png';
import reindeerImg from '@assets/generated_images/flat_vector_reindeer_face_on_green_background.png';
import snowmanImg from '@assets/generated_images/flat_vector_snowman_on_green_background.png';
import stockingImg from '@assets/generated_images/flat_vector_christmas_stocking_on_orange_background.png';
import sleighImg from '@assets/generated_images/flat_vector_sleigh_with_gifts_on_white_background.png';
import wreathImg from '@assets/generated_images/flat_vector_christmas_wreath_on_red_background.png';
import candyCaneImg from '@assets/generated_images/flat_vector_candy_cane_on_pink_background.png';

export type CardColor = 'red' | 'pink' | 'green' | 'orange' | 'white';

export interface DayContent {
  day: number;
  title: string;
  reading: string;
  meditation: string;
  gesture: string;
  color: CardColor;
  colSpan?: number;
  image?: string;
  customText?: string; // For "C'est Noël!", "Joyeux Noël", etc. overrides
}

export const adventData: DayContent[] = [
  {
    day: 1,
    title: "Réveille-toi",
    reading: "Romains 13, 11-12",
    meditation: "Décide de vivre les jours qui viennent comme un chemin, pas une course.",
    gesture: "Arrête-toi 2 minutes en silence avant de commencer la journée.",
    color: 'red'
  },
  {
    day: 2,
    title: "Prépare un lieu",
    reading: "Isaïe 40, 3",
    meditation: "Qu’est-ce qui fait obstacle dans ta vie intérieure ? Nommer suffit déjà.",
    gesture: "Range un petit coin de ta maison comme un symbole.",
    color: 'pink',
    image: ornamentImg
  },
  {
    day: 3,
    title: "Dieu se fait proche",
    reading: "Deutéronome 30, 14",
    meditation: "Dieu parle souvent dans le simple.",
    gesture: "Un message sincère à quelqu’un que tu négliges.",
    color: 'orange',
    image: treeImg
  },
  {
    day: 4,
    title: "La paix commence par toi",
    reading: "Matthieu 5, 9",
    meditation: "Choisis un conflit que tu peux apaiser.",
    gesture: "Fais le premier pas, même minuscule.",
    color: 'green',
    colSpan: 2,
    customText: "C'est Noël !"
  },
  {
    day: 5,
    title: "Dieu passe par le fragile",
    reading: "Isaïe 11, 1",
    meditation: "Ta faiblesse est un lieu où Dieu travaille.",
    gesture: "Note une fragilité que tu acceptes d’offrir.",
    color: 'white',
    image: sweaterImg
  },
  {
    day: 6,
    title: "Ne crains pas",
    reading: "Luc 1, 30",
    meditation: "Écoute en toi ce qui tremble et ce qui appelle.",
    gesture: "Un acte simple de courage aujourd’hui.",
    color: 'green'
  },
  {
    day: 7,
    title: "La lumière vient",
    reading: "Jean 1, 9",
    meditation: "Même la plus petite lumière suffit à vaincre l'obscurité.",
    gesture: "Allume une bougie ce soir et prends un temps de gratitude.",
    color: 'white'
  },
  {
    day: 8,
    title: "L'attente fertile",
    reading: "Jacques 5, 7",
    meditation: "La patience n'est pas une perte de temps, c'est une maturation.",
    gesture: "Plante une graine ou arrose une plante avec attention.",
    color: 'red',
    image: snowflakeImg
  },
  {
    day: 9,
    title: "Ouvrir la porte",
    reading: "Apocalypse 3, 20",
    meditation: "Il frappe à la porte, mais la poignée est de ton côté.",
    gesture: "Fais un geste d'accueil envers quelqu'un d'inattendu.",
    color: 'green'
  },
  {
    day: 10,
    title: "La joie simple",
    reading: "Philippiens 4, 4",
    meditation: "La joie ne dépend pas des circonstances, mais du regard.",
    gesture: "Note trois petites joies de ta journée.",
    color: 'white'
  },
  {
    day: 11,
    title: "Le silence qui parle",
    reading: "1 Rois 19, 12",
    meditation: "C'est dans le murmure d'une brise légère que Dieu se révèle.",
    gesture: "Coupe toute distraction (téléphone, musique) pendant 15 minutes.",
    color: 'pink',
    colSpan: 2,
    customText: "Joyeux Noël"
  },
  {
    day: 12,
    title: "Porter les autres",
    reading: "Galates 6, 2",
    meditation: "Nous ne sommes pas faits pour marcher seuls.",
    gesture: "Prie pour une personne qui traverse une épreuve.",
    color: 'red',
    image: wreathImg
  },
  {
    day: 13,
    title: "Regarder avec le cœur",
    reading: "1 Samuel 16, 7",
    meditation: "L'essentiel est invisible pour les yeux.",
    gesture: "Fais un compliment sincère sur une qualité intérieure d'un proche.",
    color: 'pink',
    image: candyCaneImg
  },
  {
    day: 14,
    title: "La force de la douceur",
    reading: "Matthieu 11, 29",
    meditation: "La vraie force n'écrase pas, elle relève.",
    gesture: "Réponds avec douceur à une contrariété.",
    color: 'green',
    image: reindeerImg
  },
  {
    day: 15,
    title: "Être présent",
    reading: "Exode 3, 14",
    meditation: "Le seul moment où tu peux rencontrer Dieu, c'est maintenant.",
    gesture: "Sois totalement présent à ce que tu fais, sans penser à la suite.",
    color: 'red'
  },
  {
    day: 16,
    title: "La gratitude",
    reading: "1 Thessaloniciens 5, 18",
    meditation: "Merci est le plus court et le plus puissant des prières.",
    gesture: "Dis merci à quelqu'un qui vous rend service habituellement.",
    color: 'orange'
  },
  {
    day: 17,
    title: "L'humilité",
    reading: "Philippiens 2, 3",
    meditation: "S'abaisser pour mieux aimer.",
    gesture: "Rends un service discret sans chercher à être remercié.",
    color: 'red'
  },
  {
    day: 18,
    title: "La confiance",
    reading: "Psaume 23, 1",
    meditation: "Lâcher prise, c'est laisser Dieu tenir.",
    gesture: "Confie une inquiétude à Dieu et décide de ne plus t'en tourmenter aujourd'hui.",
    color: 'orange',
    image: stockingImg
  },
  {
    day: 19,
    title: "La générosité",
    reading: "2 Corinthiens 9, 7",
    meditation: "Donner rend plus heureux que recevoir.",
    gesture: "Donne quelque chose (temps, argent, objet) à quelqu'un qui en a besoin.",
    color: 'green',
    image: snowmanImg
  },
  {
    day: 20,
    title: "La lumière du monde",
    reading: "Matthieu 5, 14",
    meditation: "Tu es fait pour briller, pas pour éblouir.",
    gesture: "Souris à un inconnu dans la rue.",
    color: 'pink'
  },
  {
    day: 21,
    title: "Le chemin de l'étoile",
    reading: "Matthieu 2, 2",
    meditation: "Suivre sa propre étoile demande du courage.",
    gesture: "Fais un pas vers un rêve ou un projet qui te tient à cœur.",
    color: 'green'
  },
  {
    day: 22,
    title: "L'accueil de l'imprévu",
    reading: "Luc 1, 38",
    meditation: "Dire oui à ce qu'on n'avait pas prévu.",
    gesture: "Accueille un changement de programme avec le sourire.",
    color: 'white'
  },
  {
    day: 23,
    title: "La promesse",
    reading: "Isaïe 9, 5",
    meditation: "La nuit n'est jamais totale.",
    gesture: "Lis un texte d'espérance ou écoute une musique qui t'élève.",
    color: 'pink',
    customText: "Ho ho ho!"
  },
  {
    day: 24,
    title: "La Nuit Sainte",
    reading: "Luc 2, 11",
    meditation: "Il est là, au cœur de ta vie.",
    gesture: "Participe à une veillée ou prends un temps de silence devant la crèche.",
    color: 'white',
    colSpan: 2,
    image: sleighImg
  }
];
