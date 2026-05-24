import supabase from '../config/supabase.js'

export const getReviews = async () => {
  const { data, error } = await supabase
    .from('feedback')
    .select('*,users(full_name,email)')

  if (error) throw error
  return data
}

export const getReviewsByUserId = async (userId) => {
  const { data, error } = await supabase
    .from('feedback')
    .select('*,users(full_name,email)')
    .eq('user_id', userId)

  if (error) throw error
  return data
}

export const getReviewsByBusinessId = async (businessId) => {
  const { data, error } = await supabase
    .from('feedback')
    .select('*,users(full_name,email)')
    .contains('tags', [`business_id:${businessId}`])

  if (error) throw error
  return data
}

export const createReview = async (reviewData) => {
  const { data, error } = await supabase
    .from('feedback')
    .insert([reviewData])
    .select('*,users(full_name,email)')
    .single()

  if (error) throw error
  return data
}

export const deleteReview = async (reviewId) => {
  const { error } = await supabase
    .from('feedback')
    .delete()
    .eq('id', reviewId)

  if (error) throw error
  return true
}
