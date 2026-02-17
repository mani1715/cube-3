import { useFormValidation } from '@/hooks/useFormValidation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const validationRules = {
  name: { required: true, minLength: 2 },
  email: { required: true, email: true },
  subject: { required: true, minLength: 5 },
  message: { required: true, minLength: 10, maxLength: 1000 },
};

export function ContactForm() {
  const onSubmit = async (values) => {
    const response = await axios.post(`${API}/contact`, values);
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    submitError,
    submitSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFormValidation(initialValues, validationRules, onSubmit);

  return (
    <Card data-testid="contact-form">
      <CardHeader>
        <CardTitle>Contact Us</CardTitle>
        <CardDescription>
          Have a question or feedback? We'd love to hear from you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.name && errors.name ? 'border-red-500' : ''}
              data-testid="name-input"
            />
            {touched.name && errors.name && (
              <p className="text-sm text-red-500" data-testid="name-error">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.email && errors.email ? 'border-red-500' : ''}
              data-testid="email-input"
            />
            {touched.email && errors.email && (
              <p className="text-sm text-red-500" data-testid="email-error">{errors.email}</p>
            )}
          </div>

          {/* Subject Field */}
          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="What is this regarding?"
              className={touched.subject && errors.subject ? 'border-red-500' : ''}
              data-testid="subject-input"
            />
            {touched.subject && errors.subject && (
              <p className="text-sm text-red-500" data-testid="subject-error">{errors.subject}</p>
            )}
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              name="message"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Please provide details about your inquiry"
              className={touched.message && errors.message ? 'border-red-500' : ''}
              rows={6}
              data-testid="message-input"
            />
            {touched.message && errors.message && (
              <p className="text-sm text-red-500" data-testid="message-error">{errors.message}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {values.message.length}/1000 characters
            </p>
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <Alert className="bg-green-50 border-green-200" data-testid="success-message">
              <AlertDescription className="text-green-800">
                Message sent successfully! We'll get back to you within 24-48 hours.
              </AlertDescription>
            </Alert>
          )}

          {/* Error Message */}
          {submitError && (
            <Alert className="bg-red-50 border-red-200" data-testid="error-message">
              <AlertDescription className="text-red-800">
                {submitError}
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
            data-testid="submit-button"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
