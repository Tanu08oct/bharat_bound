// import type { MediaAsset } from "@/types/regional";

// export function getMediaPublicUrl(asset: MediaAsset | null): string | null {
//   if (!asset?.storage_path) return null;

//   if (
//     asset.storage_path.startsWith("http://") ||
//     asset.storage_path.startsWith("https://")
//   ) {
//     return asset.storage_path;
//   }

//   const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
//   if (!baseUrl) return null;

//   const cleanPath = asset.storage_path.replace(/^\/+/, "");
//   return `${baseUrl}/storage/v1/object/public/${asset.storage_bucket}/${cleanPath}`;
// }
export interface MediaAssetRecord {
  id: string;
  storage_provider?: string | null;
  storage_bucket?: string | null;
  storage_path?: string | null;
  secure_url?: string | null;
  public_url?: string | null;
  alt_text?: string | null;
  title?: string | null;
  caption?: string | null;
  photographer_credit?: string | null;
  width?: number | null;
  height?: number | null;
}

export function resolveMediaUrl(asset: MediaAssetRecord | null | undefined): string | null {
  if (!asset) return null;

  // 1. Cloudinary or pre-resolved absolute URL
  const directUrl = asset.secure_url || asset.public_url;
  if (directUrl && /^https?:\/\//i.test(directUrl)) {
    return directUrl;
  }

  if (!asset.storage_path) return null;

  // 2. Storage path is already an absolute URL
  if (/^https?:\/\//i.test(asset.storage_path)) {
    return asset.storage_path;
  }

  // 3. Supabase Storage path
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  if (!supabaseUrl) return null;

  const bucket = asset.storage_bucket || "regional-media";
  const cleanPath = asset.storage_path.replace(/^\/+/, "");
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${cleanPath}`;
}