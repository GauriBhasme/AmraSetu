import supabase from '../config/supabase.js'

export const createEvent = async (eventData) => {
  const { data, error } = await supabase
    .from('events')
    .insert([eventData])
    .select()
    .single()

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

export const getEventsByBusinessId = async (businessId) => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('business_id', businessId)

  if (error) throw error
  return data
}

export const getEventsByUserId = async (userId) => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)

  if (error) throw error
  return data
}

export const updateEvent = async (eventId, updates) => {
  const { data, error } = await supabase
    .from('events')
    .update(updates)
    .eq('id', eventId)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteEvent = async (eventId) => {
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', eventId)

  if (error) throw error
  return true
}