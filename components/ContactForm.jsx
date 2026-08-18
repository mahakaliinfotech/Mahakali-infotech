'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId') || '';
  const productTitle = searchParams.get('product') || '';

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: '', phone: '', email: '', message: productTitle ? `I'm interested in: ${productTitle}` : '' },
  });

  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  async function onSubmit(values) {
    setStatus(null);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, productInterest: productId || undefined }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {productTitle && (
        <p className="chip">Regarding: {productTitle}</p>
      )}

      <div>
        <label className="label" htmlFor="name">Name</label>
        <input id="name" className="input" {...register('name', { required: 'Name is required' })} />
        {errors.name && <p className="mt-1 text-xs text-error-500">{errors.name.message}</p>}
      </div>

      <div>
        <label className="label" htmlFor="phone">Phone</label>
        <input id="phone" className="input" {...register('phone', { required: 'Phone is required' })} />
        {errors.phone && <p className="mt-1 text-xs text-error-500">{errors.phone.message}</p>}
      </div>

      <div>
        <label className="label" htmlFor="email">Email (optional)</label>
        <input id="email" type="email" className="input" {...register('email')} />
      </div>

      <div>
        <label className="label" htmlFor="message">Message</label>
        <textarea id="message" rows={4} className="input" {...register('message', { required: 'Message is required' })} />
        {errors.message && <p className="mt-1 text-xs text-error-500">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
        {isSubmitting ? 'Sending...' : 'Send Enquiry'}
      </button>

      {status === 'success' && (
        <p className="flex items-center gap-2 text-sm font-medium text-success-500">
          <CheckCircle2 className="h-4 w-4" /> Thanks! We&apos;ll get back to you shortly.
        </p>
      )}
      {status === 'error' && (
        <p className="flex items-center gap-2 text-sm font-medium text-error-500">
          <AlertCircle className="h-4 w-4" /> Something went wrong. Please call us instead.
        </p>
      )}
    </form>
  );
}
