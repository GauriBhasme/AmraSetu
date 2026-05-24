import supabase from '../config/supabase.js'

export const getSchemes = async () => {
  const { data, error } = await supabase
    .from('schemes')
    .select('*')

  if (error) throw error
  return data
}

export const getSchemeById = async (id) => {
  const { data, error } = await supabase
    .from('schemes')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export const searchSchemes = async (searchQuery) => {
  const { data, error } = await supabase
    .from('schemes')
    .select('*')
    .or(`Scheme Name.ilike.%${searchQuery}%,Benefits of Scheme.ilike.%${searchQuery}%,Assigned Category.ilike.%${searchQuery}%`)

  if (error) throw error
  return data
}
