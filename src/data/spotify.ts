export type FeaturedRelease = {
  title: string
  url: string
  cover: string
  kind: 'Album' | 'Single'
}

export const ARTIST = {
  name: 'Beeq',
  id: '2KMtFJN5KAx7pEeoasHJJI',
  url: 'https://open.spotify.com/artist/2KMtFJN5KAx7pEeoasHJJI',
  image:
    'https://image-cdn-fa.spotifycdn.com/image/ab67616100005174e248028606a2209e2df4f199',
  tagline: 'Cinematic metal & atmospheric songs.',
  embedUrl:
    'https://open.spotify.com/embed/artist/2KMtFJN5KAx7pEeoasHJJI?utm_source=generator',
} as const

export const FEATURED: FeaturedRelease[] = [
  {
    title: 'Stardust',
    url: 'https://open.spotify.com/album/6nTUL3V4PbOZPxklLBtfZV',
    cover:
      'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021271f8792444b4451bce2436',
    kind: 'Album',
  },
  {
    title: 'White Deer',
    url: 'https://open.spotify.com/album/01SU3NTa8uTamYnJj15Egq',
    cover:
      'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e029348bd3a7b735ac484533779',
    kind: 'Album',
  },
  {
    title: 'In the Grasp of Endless Night',
    url: 'https://open.spotify.com/album/0e8xqSZK5dQLvoSMJAnMjd',
    cover:
      'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e021ecfdc77ea9228a3b70d3cfe',
    kind: 'Album',
  },
  {
    title: 'Far Away to Another Shore',
    url: 'https://open.spotify.com/album/0i6L4jVykPao8ohxzGbh5z',
    cover:
      'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023ada5a1ade1e169a5b61a9d3',
    kind: 'Album',
  },
  {
    title: 'I Will Not Be the Sun',
    url: 'https://open.spotify.com/album/4EEtnc1E4EPBxW94jY4pA4',
    cover:
      'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02b63cbf2eec9861c0e1151406',
    kind: 'Single',
  },
]
