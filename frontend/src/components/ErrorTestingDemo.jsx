import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, WifiOff, AlertCircle, Bug } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

/**
 * Component to demonstrate error handling capabilities
 */
export function ErrorTestingDemo() {
  const [showBrokenComponent, setShowBrokenComponent] = useState(false);

  // Test API error (404)
  const testNotFoundError = async () => {
    try {
      await axios.get(`${API}/non-existent-endpoint`);
    } catch (error) {
      // Error will be handled by axios interceptor
      console.log('404 error caught and handled');
    }
  };

  // Test network error
  const testNetworkError = async () => {
    try {
      await axios.get('https://invalid-domain-that-does-not-exist-12345.com/api');
    } catch (error) {
      // Error will be handled by axios interceptor
      console.log('Network error caught and handled');
    }
  };

  // Test server error (500)
  const testServerError = async () => {
    // This will trigger a 500 error if the endpoint exists but fails
    toast.info('Server errors will be caught by the global error handler');
  };

  // Trigger React Error Boundary
  const triggerErrorBoundary = () => {
    setShowBrokenComponent(true);
  };

  // Test success toast
  const testSuccessToast = () => {
    toast.success('Success!', {
      description: 'This is a success message',
    });
  };

  // Test error toast
  const testErrorToast = () => {
    toast.error('Error occurred', {
      description: 'This is an error message',
    });
  };

  // Test info toast
  const testInfoToast = () => {
    toast.info('Information', {
      description: 'This is an informational message',
    });
  };

  // Test warning toast
  const testWarningToast = () => {
    toast.warning('Warning', {
      description: 'This is a warning message',
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🛡️ Error Handling Test Suite</CardTitle>
          <CardDescription>
            Test the global error handling system. All errors are gracefully handled with user-friendly messages.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Error Boundary Test */}
          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Bug className="h-5 w-5 text-red-600" />
              React Error Boundary
            </h3>
            <Alert className="mb-3">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Clicking this button will throw a React error and trigger the Error Boundary fallback UI.
              </AlertDescription>
            </Alert>
            <Button
              onClick={triggerErrorBoundary}
              variant="destructive"
              className="w-full sm:w-auto"
            >
              Trigger React Error
            </Button>
            {showBrokenComponent && <BrokenComponent />}
          </div>

          {/* API Error Tests */}
          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              API Error Handling
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                onClick={testNotFoundError}
                variant="outline"
                className="w-full"
              >
                Test 404 Not Found
              </Button>
              <Button
                onClick={testNetworkError}
                variant="outline"
                className="w-full"
              >
                Test Network Error
              </Button>
            </div>
          </div>

          {/* Offline Detection */}
          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <WifiOff className="h-5 w-5 text-blue-600" />
              Offline Detection
            </h3>
            <Alert>
              <AlertDescription>
                To test offline detection, open your browser's DevTools → Network tab → 
                Change throttling to "Offline". A banner will appear at the top of the page.
              </AlertDescription>
            </Alert>
          </div>

          {/* Toast Notifications */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Toast Notifications</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Button
                onClick={testSuccessToast}
                variant="outline"
                className="w-full bg-green-50 hover:bg-green-100"
              >
                Success Toast
              </Button>
              <Button
                onClick={testErrorToast}
                variant="outline"
                className="w-full bg-red-50 hover:bg-red-100"
              >
                Error Toast
              </Button>
              <Button
                onClick={testInfoToast}
                variant="outline"
                className="w-full bg-blue-50 hover:bg-blue-100"
              >
                Info Toast
              </Button>
              <Button
                onClick={testWarningToast}
                variant="outline"
                className="w-full bg-yellow-50 hover:bg-yellow-100"
              >
                Warning Toast
              </Button>
            </div>
          </div>

          {/* Features Summary */}
          <div className="border-t pt-6">
            <h3 className="font-semibold text-lg mb-3">✅ Active Error Handling Features</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Error Boundary:</strong> Catches React component errors and shows fallback UI</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>API Error Handler:</strong> Axios interceptor handles all API failures</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Offline Detection:</strong> Shows banner when internet connection is lost</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Toast Notifications:</strong> Non-intrusive notifications for all events</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Network Status Hook:</strong> Real-time online/offline detection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Graceful Degradation:</strong> User-friendly error messages for all scenarios</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * Component that throws an error to test Error Boundary
 */
function BrokenComponent() {
  // This will immediately throw an error
  throw new Error('This is a test error to demonstrate the Error Boundary');
  
  return <div>This will never render</div>;
}
