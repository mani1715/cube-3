# Global Frontend Error Handling System

## 🛡️ Overview

This application now includes a comprehensive global error handling system that provides graceful error management, user-friendly messages, and robust offline detection.

## 📦 Components

### 1. **Error Boundary** (`ErrorBoundary.jsx`)
Catches JavaScript errors anywhere in the React component tree and displays a fallback UI.

**Features:**
- Catches all React component errors
- Logs error details to console
- Shows user-friendly error page with reload button
- Displays error stack trace in development mode
- Provides HOC wrapper `withErrorBoundary` for individual components

**Usage:**
```jsx
import { ErrorBoundary } from '@/components/error';

<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

### 2. **Error Fallback UI** (`ErrorFallback.jsx`)
Clean, user-friendly error page shown when Error Boundary catches an error.

**Features:**
- Professional error message design
- "Try Again" and "Go Home" buttons
- Shows error details in development mode
- Responsive and accessible

### 3. **Offline Detector** (`OfflineDetector.jsx`)
Monitors network connection and shows a banner when offline/online.

**Features:**
- Real-time online/offline detection
- Red banner when offline
- Green banner (3 seconds) when reconnected
- Fixed position at top of screen
- Non-intrusive design

### 4. **Network Status Hook** (`useNetworkStatus.js`)
Custom React hook to detect online/offline status.

**Usage:**
```jsx
import { useNetworkStatus } from '@/hooks/useNetworkStatus';

const { isOnline, isOffline } = useNetworkStatus();
```

**Returns:**
- `isOnline` (boolean): True when connected
- `isOffline` (boolean): True when disconnected

### 5. **API Error Handler** (`apiErrorHandler.js`)
Global axios interceptor for handling API errors gracefully.

**Features:**
- Automatic error message formatting
- HTTP status code handling (400, 401, 403, 404, 500, etc.)
- Network error detection
- Toast notifications for errors
- Offline detection integration

**Functions:**

#### `setupAxiosInterceptors(axiosInstance)`
Sets up request/response interceptors on axios instance.

```jsx
import axios from 'axios';
import { setupAxiosInterceptors } from '@/utils/apiErrorHandler';

// Setup once in App.js
setupAxiosInterceptors(axios);
```

#### `handleApiError(error, options)`
Manually handle API errors with custom options.

```jsx
try {
  await axios.get('/api/data');
} catch (error) {
  handleApiError(error, { showToast: true, silent: false });
}
```

#### `withErrorHandling(apiCall, options)`
Wrapper for API calls with automatic error handling.

```jsx
const response = await withErrorHandling(
  () => axios.get('/api/data'),
  { showToast: true }
);
```

#### `getErrorMessage(error)`
Extracts user-friendly error message from axios error.

#### Helper Functions:
- `isNetworkError(error)` - Check if error is network-related
- `isServerError(error)` - Check if error is 5xx server error
- `isClientError(error)` - Check if error is 4xx client error
- `isAuthError(error)` - Check if error is 401/403 auth error

## 🎯 How It Works

### 1. **Application Startup**
```jsx
// App.js
import { ErrorBoundary, OfflineDetector } from '@/components/error';
import { setupAxiosInterceptors } from '@/utils/apiErrorHandler';
import { Toaster } from 'sonner';

// Setup axios interceptors
setupAxiosInterceptors(axios);

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <OfflineDetector />
        <Toaster richColors closeButton position="top-center" />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
```

### 2. **Error Flow**

#### React Errors:
1. Error occurs in React component
2. ErrorBoundary catches it
3. ErrorFallback UI is displayed
4. Error is logged to console
5. User can reload or go home

#### API Errors:
1. API request fails
2. Axios interceptor catches error
3. Error message is formatted
4. Toast notification is shown
5. Promise is rejected with formatted error
6. Component can handle if needed

#### Network Errors:
1. User goes offline
2. `useNetworkStatus` hook detects change
3. OfflineDetector shows red banner
4. API calls automatically show offline message
5. When reconnected, green banner appears briefly

## 📝 Error Messages

### Network Errors
- **No Connection:** "Unable to connect to server. Please check your internet connection."
- **Timeout:** "Request timeout. Please try again."
- **General Network:** "Network error. Please try again later."

### HTTP Errors
- **400:** "Invalid request. Please check your input."
- **401:** "Authentication required. Please log in."
- **403:** "You do not have permission to perform this action."
- **404:** "Resource not found."
- **429:** "Too many requests. Please try again later."
- **500:** "Server error. Please try again later."
- **502:** "Bad gateway. The server is temporarily unavailable."
- **503:** "Service unavailable. Please try again later."
- **504:** "Gateway timeout. Please try again."

## 🧪 Testing

Use the "Error Testing" tab in the application to test:
- React Error Boundary (triggers component error)
- API 404 errors
- Network errors
- Offline detection
- Toast notifications (success, error, info, warning)

## 🎨 UI/UX Features

### Error Fallback Page
- Clean, professional design
- Gradient background (red to orange)
- Error icon with circular badge
- Clear error title and description
- Two action buttons: "Try Again" and "Go Home"
- Error details visible in development mode
- Help text for users

### Offline Banner
- Fixed position at top of page
- Red background when offline
- Green background when reconnected
- WiFi icon indicators
- Smooth transitions
- Auto-dismisses after 3 seconds when reconnected

### Toast Notifications
- Top-center position
- 5-second duration
- Color-coded by type
- Close button
- Rich content support
- Non-blocking

## 🔧 Configuration

### Customize Toast Position
```jsx
<Toaster 
  richColors 
  closeButton 
  position="top-center"  // or "bottom-right", "top-left", etc.
/>
```

### Custom Error Fallback
```jsx
<ErrorBoundary FallbackComponent={MyCustomFallback}>
  <App />
</ErrorBoundary>
```

### Disable Auto-Toast for Specific API Calls
```jsx
try {
  await axios.get('/api/data');
} catch (error) {
  handleApiError(error, { showToast: false, silent: true });
}
```

## 📊 What's Covered

✅ **React Component Errors** - Error Boundary  
✅ **API Request Failures** - Axios Interceptor  
✅ **Network Connectivity** - Offline Detection  
✅ **HTTP Status Codes** - All common codes handled  
✅ **User Feedback** - Toast notifications  
✅ **Graceful Degradation** - Fallback UIs  
✅ **Development Tools** - Error details in dev mode  
✅ **Testing Suite** - Built-in error testing page  

## 🚀 Best Practices

1. **Always wrap root component with ErrorBoundary**
2. **Setup axios interceptors once in App.js**
3. **Use toast notifications for non-critical errors**
4. **Handle critical errors in components when needed**
5. **Test error scenarios during development**
6. **Monitor console for logged errors**
7. **Provide meaningful error messages to users**

## 📚 Dependencies

- **react** (19.0.0) - Core React library
- **axios** (1.8.4) - HTTP client
- **sonner** (2.0.3) - Toast notifications
- **lucide-react** (0.507.0) - Icons

No external error logging services are integrated.

## 🔒 Security

- Error details are only shown in development mode
- Sensitive error information is not exposed to users
- All errors are logged to console for debugging
- No error data is sent to external services

## 💡 Future Enhancements

Potential additions (not implemented):
- Error logging service integration (e.g., Sentry)
- Error rate limiting
- Error analytics
- Custom error pages for specific error types
- Retry mechanism for failed requests
- Request queuing when offline

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Status:** ✅ Production Ready
