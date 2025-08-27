import { supabase } from "@/integrations/supabase/client";

export async function getUserRole(userId: string) {
  console.log("Checking user role for userId:", userId);

  let { data: user_roles, error } = await supabase
    .from("user_roles")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) {
    console.error("Error fetching user role:", error);
    return null;
  }

  // @ts-ignore
  return user_roles?.user_role || null;
}
