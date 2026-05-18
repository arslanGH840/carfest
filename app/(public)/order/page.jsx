export const dynamic = 'force-dynamic'

import FormPage from '@/components/FormPage'
import { submitOrder } from '@/app/actions'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'abc@gmail.com' },
  { name: 'phone_number', label: 'Phone Number', type: 'tel', required: true },
  { name: 'vehicle_type', label: 'Vehicle Type', type: 'select', options: ['SUV', 'CAR', 'VAN', 'PICKUP', 'SPORTS CAR', 'OTHERS'] },
  { name: 'model', label: 'Make and Model', placeholder: 'e.g. Mercedes S-Class, Suzuki Baleno', required: true },
  { name: 'address', label: 'Residential Address', type: 'textarea', rows: 2 },
  { name: 'bank', label: 'Select Your Bank', type: 'select', options: ['HBL', 'MCB', 'BOP', 'ABL'] },
  { name: 'account_number', label: 'Account Number', required: true },
  { name: 'special_instructions', label: 'Special Order Instructions', type: 'textarea' },
]

export default function OrderPage() {
  return <FormPage title="Order Placement Form" action={submitOrder} submitLabel="Confirm Order" fields={FIELDS} />
}
