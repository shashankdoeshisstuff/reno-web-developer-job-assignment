'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SchoolFormData, schoolFormSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface SchoolFormProps {
  onSubmit: (data: SchoolFormData & { image: string }) => Promise<{ success: boolean; id?: number; error?: string }>;
}

export function SchoolForm({ onSubmit }: SchoolFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);
  const router = useRouter();

  const form = useForm<SchoolFormData>({
    resolver: zodResolver(schoolFormSchema),
    defaultValues: {
      name: '',
      address: '',
      city: '',
      state: '',
      contact: '',
      email_id: '',
    },
  });

  const handleSubmit = async (data: SchoolFormData) => {
    setIsSubmitting(true);
    setSubmitResult(null);
    
    try {
      const result = await onSubmit({ ...data, image: '/school.jpg' });
      
      if (result.success) {
        setSubmitResult({ 
          success: true, 
          message: 'School added successfully! You can view it in the schools directory.' 
        });
        form.reset();
        
        // Redirect after success
        setTimeout(() => {
          router.push('/show-schools');
        }, 2000);
      } else {
        setSubmitResult({ 
          success: false, 
          message: result.error || 'Failed to add school. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitResult({ 
        success: false, 
        message: 'An unexpected error occurred. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>School Name *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter school name" 
                    {...field} 
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter email address" 
                    type="email" 
                    {...field} 
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contact"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter 10-digit contact number" 
                    {...field} 
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter city" 
                    {...field} 
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter state" 
                    {...field} 
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Address *</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Enter complete address" 
                  {...field} 
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {submitResult && (
          <div
            className={`p-4 rounded-md ${
              submitResult.success
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            <div className="flex items-center">
              {submitResult.success ? (
                <span className="text-green-500 mr-2">✓</span>
              ) : (
                <span className="text-red-500 mr-2">✗</span>
              )}
              {submitResult.message}
            </div>
            {submitResult.success && (
              <p className="text-sm mt-2 text-green-700">
                Redirecting to schools directory...
              </p>
            )}
          </div>
        )}

        <div className="flex space-x-4">
          <Button 
            type="submit" 
            disabled={isSubmitting} 
            className="flex-1"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin mr-2">⏳</span>
                Adding School...
              </>
            ) : (
              'Add School'
            )}
          </Button>
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => form.reset()}
            disabled={isSubmitting}
          >
            Clear Form
          </Button>
        </div>

        <div className="text-xs text-muted-foreground text-center">
          <p>* All fields are required</p>
        </div>
      </form>
    </Form>
  );
}