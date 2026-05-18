'use server'
import { supabase } from '@/lib/supabase'

export async function submitContact(_, formData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    ph_no: formData.get('ph_no'),
    reason: formData.get('reason'),
    complain: formData.get('complain'),
  }
  const { error } = await supabase.from('contact').insert(data)
  return error ? { error: 'Failed to submit. Please try again.' } : { success: true }
}

export async function submitOrder(_, formData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone_number: formData.get('phone_number'),
    vehicle_type: formData.get('vehicle_type'),
    model: formData.get('model'),
    address: formData.get('address'),
    bank: formData.get('bank'),
    account_number: formData.get('account_number'),
    special_instructions: formData.get('special_instructions'),
  }
  const { error } = await supabase.from('orders').insert(data)
  return error ? { error: 'Failed to place order. Please try again.' } : { success: true }
}

export async function submitReview(_, formData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    review: formData.get('review'),
  }
  const { error } = await supabase.from('review').insert(data)
  return error ? { error: 'Failed to submit review. Please try again.' } : { success: true }
}
