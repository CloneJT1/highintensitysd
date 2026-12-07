export type LatestWin = {
  id: string;
  heading: string;
  dateLabel: string;
  text: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  credit: string;
};

export const latestWins: LatestWin[] = [
  {
    id: '12u-girls-showdown-winter-classic-2026',
    heading: '12U Girls Champions',
    dateLabel: 'Dec 6, 2026',
    text: 'Our High Intensity 12U girls won the 12U girls 7v7 championship at The Showdown Series SD7 The Winter Classic in Orange County on Sunday, Dec 6, 2026. Congrats to the girls and the coaches.',
    image: {
      src: '/images/12u-girls-champs.webp',
      alt: 'High Intensity 12U girls team and coaches on the SD7 Showdown Series podium after winning the 12U girls 7v7 championship.',
      width: 1600,
      height: 1065,
    },
    credit: 'Photo: The Showdown Series',
  },
];
