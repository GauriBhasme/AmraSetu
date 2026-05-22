import supabase from '../config/supabase.js'

export const createEvent = async (eventData) => {
  const { data, error } = await supabase
    .from('events')
    .insert([eventData])
    .select()

  if (error) throw error

  return data
}

export const getApprovedEvents = async () => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('approval_status', 'approved')

  if (error) throw error

  return data
}