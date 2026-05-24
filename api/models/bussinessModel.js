import supabase from '../config/supabase.js'

export const getBusinesses = async () => {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')

  if (error) throw error
  return data
}

export const getBusinessByOwnerId = async (userId) => {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error
  return data
}

export const createBusiness = async (businessData) => {
  const { data, error } = await supabase
    .from('businesses')
    .insert([businessData])
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateBusiness = async (businessId, updates) => {
  const { data, error } = await supabase
    .from('businesses')
    .update(updates)
    .eq('id', businessId)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteBusiness = async (businessId) => {
  const { error } = await supabase
    .from('businesses')
    .delete()
    .eq('id', businessId)

  if (error) throw error
  return true
}
