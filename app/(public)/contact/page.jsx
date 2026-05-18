export const dynamic = 'force-dynamic'

import FormPage from '@/components/FormPage'
import { submitContact } from '@/app/actions'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'abc@gmail.com', required: true },
  { name: 'ph_no', label: 'Phone Number', type: 'tel' },
  { name: 'reason', label: 'Reason', type: 'select', options: ['Query', 'Complaint', 'Others'] },
  { name: 'complain', label: 'Your Message', type: 'textarea', placeholder: 'Write your query or complaint here…', required: true },
]

export default function ContactPage() {
  return <FormPage title="Contact Us" action={submitContact} submitLabel="Send Message" fields={FIELDS} />
}
