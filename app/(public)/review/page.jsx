export const dynamic = 'force-dynamic'

import FormPage from '@/components/FormPage'
import { submitReview } from '@/app/actions'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'abc@gmail.com' },
  { name: 'review', label: 'Your Review', type: 'textarea', rows: 4, required: true },
]

export default function ReviewPage() {
  return <FormPage title="Leave a Review" action={submitReview} submitLabel="Submit Review" fields={FIELDS} />
}
