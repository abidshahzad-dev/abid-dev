'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FormData {
  name: string;
  email: string;
  subject: string;
  budget: string;
  message: string;
  honeypot?: string;
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Honeypot check (client-side)
    if (data.honeypot) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          budget: data.budget,
          message: data.message,
        }),
      });

      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const inputClasses =
    'w-full px-4 py-3 rounded-xl glass border border-slate-200 dark:border-white/10 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm';

  const labelClasses = 'block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5';

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-10 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          Thanks for reaching out. I&apos;ll get back to you within 24 hours.
        </p>
        <Button onClick={() => setStatus('idle')} variant="outline" size="sm">
          Send Another
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass rounded-2xl p-6 md:p-8"
    >
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Send a Message
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Honeypot - hidden from real users */}
        <div className="hidden" aria-hidden="true">
          <input
            {...register('honeypot')}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={labelClasses}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              className={inputClasses}
              {...register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
                maxLength: { value: 100, message: 'Name is too long' },
              })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className={labelClasses}>
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              className={inputClasses}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="subject" className={labelClasses}>
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              id="subject"
              type="text"
              placeholder="Project inquiry"
              className={inputClasses}
              {...register('subject', {
                required: 'Subject is required',
                maxLength: { value: 200, message: 'Subject is too long' },
              })}
            />
            {errors.subject && (
              <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="budget" className={labelClasses}>
              Budget Range
            </label>
            <select
              id="budget"
              className={inputClasses}
              {...register('budget')}
            >
              <option value="">Select budget</option>
              <option value="< $1,000">Less than $1,000</option>
              <option value="$1,000 - $3,000">$1,000 – $3,000</option>
              <option value="$3,000 - $8,000">$3,000 – $8,000</option>
              <option value="$8,000+">$8,000+</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClasses}>
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Tell me about your project..."
            className={inputClasses}
            {...register('message', {
              required: 'Message is required',
              minLength: { value: 20, message: 'Please write at least 20 characters' },
              maxLength: { value: 2000, message: 'Message is too long (max 2000 characters)' },
            })}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
          )}
        </div>

        {status === 'error' && (
          <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
            Something went wrong. Please try again or email me directly.
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          loading={status === 'loading'}
          className="w-full"
        >
          <Send className="w-4 h-4" />
          Send Message
        </Button>
      </form>
    </motion.div>
  );
}
