import { supabase } from "@/integrations/supabase/client";
import type { TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export async function submitComplaint({
  userId,
  title,
  category,
  priority,
  location,
  contact_info,
  description,
}: {
  userId: string;
  title: string;
  category: string;
  priority: string;
  location: string;
  contact_info: string;
  description: string;
}) {
  const payload: TablesInsert<"complaints"> = {
    user_id: userId,
    title,
    category,
    priority,
    location,
    contact_info,
    description,
  };
  const { data, error } = await supabase.from("complaints").insert([payload]);

  if (error) throw error;
  return data;
}

export async function fetchUserComplaints(userId: string) {
  const { data, error } = await supabase
    .from("complaints")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function fetchAllComplaints() {
  const { data, error } = await supabase
    .from("complaints")
    .select(
      `
      *,
      profiles!complaints_user_id_fkey(email, full_name)
    `
    )
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function updateComplaintStatus(
  complaintId: string,
  updates: {
    status?: string;
    response?: string;
    assigned_to?: string;
  }
) {
  const { data, error } = await supabase
    .from("complaints")
    .update(updates)
    .eq("id", complaintId)
    .select();

  if (error) throw error;
  return data;
}
