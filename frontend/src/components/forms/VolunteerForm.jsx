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
  phone: '',
  skills: '',
  availability: '',
  message: '',
};

const validationRules = {
  name: { required: true, minLength: 2 },
  email: { required: true, email: true },
  phone: { required: true, phone: true },
  skills: { required: true, minLength: 10 },
  availability: { required: true },
  message: { maxLength: 500 },
};

export function VolunteerForm() {
  const onSubmit = async (values) => {
    const response = await axios.post(`${API}/volunteer`, values);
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
    <Card data-testid="volunteer-form">
      <CardHeader>
        <CardTitle>Volunteer Application</CardTitle>
        <CardDescription>
          Join our team of volunteers and make a difference in the community.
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

          {/* Skills Field */}
          <div className="space-y-2">
            <Label htmlFor="skills">Skills & Experience *</Label>
            <Textarea
              id="skills"
              name="skills"
              value={values.skills}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Tell us about your relevant skills and experience"
              className={touched.skills && errors.skills ? 'border-red-500' : ''}
              rows={4}
              data-testid="skills-input"
            />
            {touched.skills && errors.skills && (
              <p className="text-sm text-red-500" data-testid="skills-error">{errors.skills}</p>
            )}
          </div>

          {/* Availability Field */}
          <div className="space-y-2">
            <Label htmlFor="availability">Availability *</Label>
            <Input
              id="availability"
              name="availability"
              type="text"
              value={values.availability}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Weekends, Mon-Fri evenings"
              className={touched.availability && errors.availability ? 'border-red-500' : ''}
              data-testid="availability-input"
            />
            {touched.availability && errors.availability && (
              <p className="text-sm text-red-500" data-testid="availability-error">{errors.availability}</p>
            )}
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <Label htmlFor="message">Additional Message</Label>
            <Textarea
              id="message"
              name="message"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Why do you want to volunteer with us?"
              className={touched.message && errors.message ? 'border-red-500' : ''}
              rows={4}
              data-testid="message-input"
            />
            {touched.message && errors.message && (
              <p className="text-sm text-red-500" data-testid="message-error">{errors.message}</p>
            )}
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <Alert className="bg-green-50 border-green-200" data-testid="success-message">
              <AlertDescription className="text-green-800">
                Application submitted successfully! We'll review it and get back to you soon.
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
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
