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
  position: '',
  experience: '',
  resume_url: '',
  cover_letter: '',
};

const validationRules = {
  name: { required: true, minLength: 2 },
  email: { required: true, email: true },
  phone: { required: true, phone: true },
  position: { required: true, minLength: 3 },
  experience: { required: true, minLength: 10 },
  resume_url: { maxLength: 500 },
  cover_letter: { required: true, minLength: 50, maxLength: 1500 },
};

export function CareerApplicationForm() {
  const onSubmit = async (values) => {
    const response = await axios.post(`${API}/career-application`, values);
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
    <Card data-testid="career-form">
      <CardHeader>
        <CardTitle>Career Application</CardTitle>
        <CardDescription>
          Apply for a position with our team. We're excited to learn about you!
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

          {/* Position Field */}
          <div className="space-y-2">
            <Label htmlFor="position">Position Applied For *</Label>
            <Input
              id="position"
              name="position"
              type="text"
              value={values.position}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Software Engineer, Product Manager"
              className={touched.position && errors.position ? 'border-red-500' : ''}
              data-testid="position-input"
            />
            {touched.position && errors.position && (
              <p className="text-sm text-red-500" data-testid="position-error">{errors.position}</p>
            )}
          </div>

          {/* Experience Field */}
          <div className="space-y-2">
            <Label htmlFor="experience">Years of Experience *</Label>
            <Input
              id="experience"
              name="experience"
              type="text"
              value={values.experience}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., 5 years in software development"
              className={touched.experience && errors.experience ? 'border-red-500' : ''}
              data-testid="experience-input"
            />
            {touched.experience && errors.experience && (
              <p className="text-sm text-red-500" data-testid="experience-error">{errors.experience}</p>
            )}
          </div>

          {/* Resume URL Field */}
          <div className="space-y-2">
            <Label htmlFor="resume_url">Resume URL (Optional)</Label>
            <Input
              id="resume_url"
              name="resume_url"
              type="url"
              value={values.resume_url}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="https://example.com/resume.pdf"
              className={touched.resume_url && errors.resume_url ? 'border-red-500' : ''}
              data-testid="resume-input"
            />
            {touched.resume_url && errors.resume_url && (
              <p className="text-sm text-red-500" data-testid="resume-error">{errors.resume_url}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Link to your online resume or portfolio
            </p>
          </div>

          {/* Cover Letter Field */}
          <div className="space-y-2">
            <Label htmlFor="cover_letter">Cover Letter *</Label>
            <Textarea
              id="cover_letter"
              name="cover_letter"
              value={values.cover_letter}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Tell us why you're interested in this position and what makes you a great fit"
              className={touched.cover_letter && errors.cover_letter ? 'border-red-500' : ''}
              rows={8}
              data-testid="cover-letter-input"
            />
            {touched.cover_letter && errors.cover_letter && (
              <p className="text-sm text-red-500" data-testid="cover-letter-error">{errors.cover_letter}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {values.cover_letter.length}/1500 characters (minimum 50 required)
            </p>
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <Alert className="bg-green-50 border-green-200" data-testid="success-message">
              <AlertDescription className="text-green-800">
                Application submitted successfully! We'll review your application and contact you soon.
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
            {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
