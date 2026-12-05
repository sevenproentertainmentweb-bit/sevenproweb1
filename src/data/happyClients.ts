export type ClientPartnershipType = 'regular' | 'event';

export interface HappyClientLogo {
  id: string;
  src: string;
  alt: string;
  partnershipType: ClientPartnershipType;
}

/**
 * Perusahaan & venue yang bekerja sama secara reguler dengan Sevenpro Entertainment.
 */
export const REGULAR_CLIENT_LOGOS: HappyClientLogo[] = [
  {
    id: 'regular-1',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944120/01d0f989-d9d0-42ba-ad64-7186bd4256c6.png',
    alt: 'Sevenpro Entertainment Regular Partner 1',
  },
  {
    id: 'regular-2',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944128/2ca6a6c1-0589-4d2f-b3cc-27ec17fdb349.png',
    alt: 'Sevenpro Entertainment Regular Partner 2',
  },
  {
    id: 'regular-3',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944137/9213ec60-1446-478b-bdf9-32b959ca2be6.png',
    alt: 'Sevenpro Entertainment Regular Partner 3',
  },
  {
    id: 'regular-4',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944140/03cb42de-41fa-4f63-adfe-ed3fe7ce6202.png',
    alt: 'Sevenpro Entertainment Regular Partner 4',
  },
  {
    id: 'regular-5',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944192/1d6bf718-9583-4224-a6db-46db964e35cc.png',
    alt: 'Sevenpro Entertainment Regular Partner 5',
  },
  {
    id: 'regular-6',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795964122/1240fcab-aaa3-43bc-a73d-b46da070b0b1.png',
    alt: 'Sevenpro Entertainment Regular Partner 6',
  },
  {
    id: 'regular-7',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795964131/980a56af-90f5-4aae-babe-955e73d808b5.png',
    alt: 'Sevenpro Entertainment Regular Partner 7',
  },
  {
    id: 'regular-8',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795964164/51a9ac7e-d676-40b9-81db-b41cb9fe12b1.png',
    alt: 'Sevenpro Entertainment Regular Partner 8',
  },
  {
    id: 'regular-9',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795964202/5fbb781d-2438-4cc8-b9c4-675cf407b2da.png',
    alt: 'Sevenpro Entertainment Regular Partner 9',
  },
  {
    id: 'regular-10',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796376839/c07c4427-94b8-43ca-aa51-cae312822204.png',
    alt: 'Sevenpro Entertainment Regular Partner 10',
  },
  {
    id: 'regular-11',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796377178/15f6bb6e-e728-4ee5-b2a4-e856e8921acf.png',
    alt: 'Sevenpro Entertainment Regular Partner 11',
  },
  {
    id: 'regular-12',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796377209/cf36992c-b068-4d30-b47b-4ba81d0c52ea.png',
    alt: 'Sevenpro Entertainment Regular Partner 12',
  },
  {
    id: 'regular-13',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796377391/6d908d83-1724-432a-8ec8-d18b6a529265.png',
    alt: 'Sevenpro Entertainment Regular Partner 13',
  },
  {
    id: 'regular-14',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796377641/a7176e1b-e66a-4b32-8761-fbf05b160066.png',
    alt: 'Sevenpro Entertainment Regular Partner 14',
  },
  {
    id: 'regular-15',
    partnershipType: 'regular',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796377766/f39df81f-c46b-485e-ae93-0095f4caa29a.png',
    alt: 'Sevenpro Entertainment Regular Partner 15',
  },
];

/**
 * Klien & partner kolaborasi khusus event (digabung sementara pada section Our Happy Client).
 */
export const EVENT_CLIENT_LOGOS: HappyClientLogo[] = [
  {
    id: 'event-1',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378192/b5cd16a3-32b7-4623-a421-51fe3e896823.png',
    alt: 'Sevenpro Entertainment Event Client 1',
  },
  {
    id: 'event-2',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378340/5f87231a-a3d7-48ec-b765-b354c8539f78.png',
    alt: 'Sevenpro Entertainment Event Client 2',
  },
  {
    id: 'event-3',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378366/00ed6c9c-2edf-4781-8fdc-c95d408d3fde.png',
    alt: 'Sevenpro Entertainment Event Client 3',
  },
  {
    id: 'event-4',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378420/ba4f7d8e-b5a9-4987-b1b0-2221b089bc4b.png',
    alt: 'Sevenpro Entertainment Event Client 4',
  },
  {
    id: 'event-5',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378448/3d20ea3f-5c42-4e1b-b2e0-8688ab98924e.png',
    alt: 'Sevenpro Entertainment Event Client 5',
  },
  {
    id: 'event-6',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378458/483ca757-287e-481c-9092-0de1f8e37664.png',
    alt: 'Sevenpro Entertainment Event Client 6',
  },
  {
    id: 'event-7',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378504/64b44ca7-ef1b-48b4-ae09-5c4d470db6be.png',
    alt: 'Sevenpro Entertainment Event Client 7',
  },
  {
    id: 'event-8',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378592/4bc6b3cc-ad6f-449c-ae74-8679e2026805.png',
    alt: 'Sevenpro Entertainment Event Client 8',
  },
  {
    id: 'event-9',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378635/7a6b0d8a-f0ef-402a-b039-eed33350af8a.png',
    alt: 'Sevenpro Entertainment Event Client 9',
  },
  {
    id: 'event-10',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378657/e2773f76-e3c2-4aad-b1f4-062b5f38ee07.png',
    alt: 'Sevenpro Entertainment Event Client 10',
  },
  {
    id: 'event-11',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378689/b38e9cae-3d81-4fa5-ac6a-5e59ded690e1.png',
    alt: 'Sevenpro Entertainment Event Client 11',
  },
  {
    id: 'event-12',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378731/ecbb638a-24f4-4d5d-8d9d-ca1e060abb77.png',
    alt: 'Sevenpro Entertainment Event Client 12',
  },
  {
    id: 'event-13',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378751/64cbf790-370d-40f5-847e-4391ee4d7091.png',
    alt: 'Sevenpro Entertainment Event Client 13',
  },
  {
    id: 'event-14',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378785/2babdf7f-d555-480b-a05c-18db93a4eb2c.png',
    alt: 'Sevenpro Entertainment Event Client 14',
  },
  {
    id: 'event-15',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378790/02f40dae-0b44-4333-88ee-96537720d11d.png',
    alt: 'Sevenpro Entertainment Event Client 15',
  },
  {
    id: 'event-16',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378861/09b519cf-e6a1-429d-8f59-11f28d5115e0.png',
    alt: 'Sevenpro Entertainment Event Client 16',
  },
  {
    id: 'event-17',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378880/b2bbfeb7-0cb9-474e-a167-007a1b723f16.png',
    alt: 'Sevenpro Entertainment Event Client 17',
  },
  {
    id: 'event-18',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378899/bf55c695-c536-4ecd-9341-aa371a8c69b2.png',
    alt: 'Sevenpro Entertainment Event Client 18',
  },
  {
    id: 'event-19',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378925/0bc6e76a-7e6e-4c4e-bb1c-15d664359370.png',
    alt: 'Sevenpro Entertainment Event Client 19',
  },
  {
    id: 'event-20',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378964/b20ab3eb-edf0-452b-b21b-4986137bd533.png',
    alt: 'Sevenpro Entertainment Event Client 20',
  },
  {
    id: 'event-21',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796378990/bbdb6571-b183-40e1-baf0-d953e30d4879.png',
    alt: 'Sevenpro Entertainment Event Client 21',
  },
  {
    id: 'event-22',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796379008/243179c3-f0c0-4284-bd30-12c0833d9966.png',
    alt: 'Sevenpro Entertainment Event Client 22',
  },
  {
    id: 'event-23',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796379026/6b12e619-0642-478c-b666-55dac2112bb1.png',
    partnershipType: 'event',
    alt: 'Sevenpro Entertainment Event Client 23',
  },
  {
    id: 'event-24',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796379099/82614bb9-d832-45b8-9d37-0b90ce93a579.png',
    alt: 'Sevenpro Entertainment Event Client 24',
  },
  {
    id: 'event-25',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796379108/01cc6471-c67c-4171-b2e4-1cc44e10a5d7.png',
    alt: 'Sevenpro Entertainment Event Client 25',
  },
  {
    id: 'event-26',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796401206/947fd239-8132-4e79-9aa6-4e9b9fdd96f0.png',
    alt: 'Sevenpro Entertainment Event Client 26',
  },
  {
    id: 'event-27',
    partnershipType: 'event',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1796401248/f63d946f-2a9b-43b1-88bd-0444c0deb46a.png',
    alt: 'Sevenpro Entertainment Event Client 27',
  },
  {
    id: 'event-28',
    partnershipType: 'event',
    src: '/assets/aistudio/nuanu_logo_6c4d03dd.jfif',
    alt: 'Nuanu Creative City Bali — Sevenpro Entertainment Client Partner',
  },
  {
    id: 'event-29',
    partnershipType: 'event',
    src: '/assets/aistudio/mallbaligaleria_955f1156.png',
    alt: 'Mal Bali Galeria — Sevenpro Entertainment Client Partner',
  },
];

export const ALL_HAPPY_CLIENT_LOGOS: HappyClientLogo[] = [
  ...REGULAR_CLIENT_LOGOS,
  ...EVENT_CLIENT_LOGOS,
];
