// interfaces para tipar la respuesta de la API de Giphy
// se pueden generar automaticamente con la extension de VSCode "JSON to TS"
//USANDO json paste and code

//!las interfaces no transforman los datos, solo sirven para tipar los datos y ayudar a TypeScript a entender que tipo de datos estamos manejando
// es decir, las interfaces no hacen ninguna validacion de los datos que recibimos de la API
// por lo que debemos asegurarnos de que los datos que recibimos son correctos y cumplen con la interfaz
export interface GiphyResponse {
  data: GiphyGif[];
  meta: Meta;
  pagination: Pagination;
}

export interface GiphyGif {
  type: Type;
  id: string;
  url: string;
  slug: string;
  bitly_gif_url: string;
  bitly_url: string;
  embed_url: string;
  // username: Username;
  source: string;
  title: string;
  rating: Rating;
  content_url: string;
  source_tld: string;
  source_post_url: string;
  is_sticker: number;
  import_datetime: Date;
  trending_datetime: Date | TrendingDatetimeEnum;
  images: Images;
  analytics_response_payload: string;
  analytics: Analytics;
  alt_text: string;
  is_low_contrast: boolean;
  source_caption?: string;
  user?: User;
}

export interface Analytics {
  onload: Onclick;
  onclick: Onclick;
  onsent: Onclick;
}

export interface Onclick {
  url: string;
}

export interface Images {
  original: FixedHeight;
  fixed_height: FixedHeight;
  fixed_height_downsampled: FixedHeight;
  fixed_height_small: FixedHeight;
  fixed_width: FixedHeight;
  fixed_width_downsampled: FixedHeight;
  fixed_width_small: FixedHeight;
}

export interface FixedHeight {
  height: string;
  width: string;
  size: string;
  url: string;
  mp4_size?: string;
  mp4?: string;
  webp_size: string;
  webp: string;
  frames?: string;
  hash?: string;
}
//ignorar los errores de enum porque algunos valores pueden ser vacios o no conocidos
export type Rating = "g" | "pg" | "pg-13" | "r";

export type TrendingDatetimeEnum = "0000-00-00 00:00:00";

export type Type = "gif";

export interface User {
  avatar_url: string;
  banner_image: string;
  banner_url: string;
  profile_url: string;
  // username: Username;
  display_name: string;
  description: string;
  instagram_url: string;
  website_url: string;
  is_verified: boolean;
}

// export enum Username {
//   Animelab = "animelab",
//   Empty = "",
//   Mannyjammy = "mannyjammy",
//   Netflixlat = "netflixlat",
// }

export interface Meta {
  status: number;
  msg: string;
  response_id: string;
}

export interface Pagination {
  total_count: number;
  count: number;
  offset: number;
}
