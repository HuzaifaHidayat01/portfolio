import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export type Project = { id: string; title: string; category: string; description: string; images: string[]; pdfs: string[]; software: string[]; completed_on: string | null; published: boolean; created_at: string };
export const BUCKET = "portfolio";
