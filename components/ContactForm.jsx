'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, AlertCircle, Send, User, Phone, Mail, MessageSquare, Loader2 } from 'lucide-react';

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
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      message: productTitle ? `I'm interested in: ${productTitle}` : '',
    },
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

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-success-50 bg-success-50 py-10 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-500/10">
          <CheckCircle2 className="h-8 w-8 text-success-500" />
        </div>
        <div>
          <p className="font-display text-lg font-bold text-ink-900">Enquiry Sent! 🎉</p>
          <p className="mt-1.5 text-sm text-ink-500">
            Thanks! We&apos;ve received your message and will get back to you shortly via phone or email.
          </p>
        </div>
        <button
          onClick={() => setStatus(null)}
          className="mt-2 text-sm font-medium text-circuit-500 hover:text-circuit-600 transition-colors"
        >
          Send another enquiry →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {productTitle && (
        <div className="flex items-center gap-2 rounded-xl border border-circuit-100 bg-circuit-50 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-circuit-500 shrink-0" />
          <p className="text-xs font-medium text-circuit-700">Enquiry about: <span className="font-semibold">{productTitle}</span></p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label className="label" htmlFor="cf-name">
            Full Name <span className="text-error-500">*</span>
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              id="cf-name"
              className={`input pl-10 ${errors.name ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20' : ''}`}
              placeholder="Your name"
              {...register('name', { required: 'Name is required' })}
            />
          </div>
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-error-500">
              <AlertCircle className="h-3 w-3" /> {errors.name.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="label" htmlFor="cf-phone">
            Phone Number <span className="text-error-500">*</span>
          </label>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              id="cf-phone"
              type="tel"
              className={`input pl-10 ${errors.phone ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20' : ''}`}
              placeholder="9XXXXXXXXX"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' },
              })}
            />
          </div>
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-error-500">
              <AlertCircle className="h-3 w-3" /> {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="label" htmlFor="cf-email">
          Email Address <span className="text-xs font-normal text-ink-400">(optional)</span>
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            id="cf-email"
            type="email"
            className="input pl-10"
            placeholder="you@example.com"
            {...register('email')}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="label" htmlFor="cf-message">
          Message <span className="text-error-500">*</span>
        </label>
        <div className="relative">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-ink-400" />
          <textarea
            id="cf-message"
            rows={4}
            className={`input pl-10 resize-none ${errors.message ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20' : ''}`}
            placeholder="Tell us what you need — product name, quantity, or any questions..."
            {...register('message', { required: 'Please write a message' })}
          />
        </div>
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-error-500">
            <AlertCircle className="h-3 w-3" /> {errors.message.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full sm:w-auto"
          id="contact-form-submit"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Enquiry
            </>
          )}
        </button>
        <p className="text-xs text-ink-400">We typically respond within a few hours.</p>
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-2.5 rounded-xl border border-error-500/20 bg-error-50 p-4">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-error-500" />
          <div>
            <p className="text-sm font-medium text-error-500">Something went wrong</p>
            <p className="mt-0.5 text-xs text-ink-500">
              Please try again or call us directly at{' '}
              <a href="tel:9909805313" className="font-semibold text-error-500">9909805313</a>
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
