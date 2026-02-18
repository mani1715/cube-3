import { useFormValidation } from '@/hooks/useFormValidation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const initialValues = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  notes: '',
};

const validationRules = {
  name: { required: true, minLength: 2 },
  email: { required: true, email: true },
  phone: { required: true, phone: true },
  date: { required: true },
  time: { required: true },
  notes: { maxLength: 500 },
};

export function BookSessionForm() {
  const onSubmit = async (values) => {
    const response = await axios.post(`${API}/book-session`, values);
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    // Show success toast
    toast.success('Session booked successfully!', {
      description: 'We will contact you shortly to confirm your booking.',
    });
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
    <Card data-testid="book-session-form">
      <CardHeader>
        <CardTitle>Book a Session</CardTitle>
        <CardDescription>
          Fill out the form below to schedule a session with us.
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

          {/* Phone Field */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="(123) 456-7890"
              className={touched.phone && errors.phone ? 'border-red-500' : ''}
              data-testid="phone-input"
            />
            {touched.phone && errors.phone && (
              <p className="text-sm text-red-500" data-testid="phone-error">{errors.phone}</p>
            )}
          </div>

          {/* Date and Time Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date *</Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={values.date}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.date && errors.date ? 'border-red-500' : ''}
                data-testid="date-input"
              />
              {touched.date && errors.date && (
                <p className="text-sm text-red-500" data-testid="date-error">{errors.date}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Preferred Time *</Label>
              <Input
                id="time"
                name="time"
                type="time"
                value={values.time}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.time && errors.time ? 'border-red-500' : ''}
                data-testid="time-input"
              />
              {touched.time && errors.time && (
                <p className="text-sm text-red-500" data-testid="time-error">{errors.time}</p>
              )}
            </div>
          </div>

          {/* Notes Field */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              name="notes"
              value={values.notes}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Any specific topics or questions you'd like to discuss?"
              className={touched.notes && errors.notes ? 'border-red-500' : ''}
              rows={4}
              data-testid="notes-input"
            />
            {touched.notes && errors.notes && (
              <p className="text-sm text-red-500" data-testid="notes-error">{errors.notes}</p>
            )}
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <Alert className="bg-green-50 border-green-200" data-testid="success-message">
              <AlertDescription className="text-green-800">
                Session booked successfully! We'll contact you shortly to confirm.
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
            {isSubmitting ? 'Booking...' : 'Book Session'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
