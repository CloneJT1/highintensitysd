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
    id: '13u-boys-hardcount-grinch-games-2026',
    heading: '13U Boys Champions',
    dateLabel: 'Dec 12–13, 2026',
    text: 'Our High Intensity 13U Boys went 5–0 to win the 13U championship at the Hardcount Grinch Games Winter National Championship. Congrats to the boys and the coaches.',
    image: {
      src: '/images/13u-boys-champs.webp',
      alt: 'High Intensity 13U boys and Coach Anthony on the Hardcount Grinch Games championship stage, holding the Clutch Player and MVP footballs beside giant holiday ornaments.',
      width: 1600,
      height: 1600,
    },
    credit: 'Photo: Hardcount Grinch Games',
  },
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
