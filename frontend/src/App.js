import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { SkeletonLoader, EmptyState } from "@/components/shared";
import { BookSessionForm, VolunteerForm, ContactForm, CareerApplicationForm } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBoundary, OfflineDetector } from "@/components/error";
import { ErrorTestingDemo } from "@/components/ErrorTestingDemo";
import { Toaster } from "sonner";
import { setupAxiosInterceptors } from "@/utils/apiErrorHandler";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Setup global axios error handling
setupAxiosInterceptors(axios);

const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);

  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  const handleLoadingDemo = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  const handleEmptyStateDemo = () => {
    setShowEmpty(!showEmpty);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href="https://emergent.sh"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img 
                  src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
                  alt="Emergent"
                  className="h-10 w-10 rounded"
                />
              </a>
              <h1 className="text-2xl font-bold text-white">Form Validation Demo</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle>✅ All Forms with Inline Validation + Global Error Handling</CardTitle>
              <CardDescription className="text-base">
                All forms feature lightweight, custom validation without third-party libraries. 
                <strong className="block mt-2">🛡️ NEW: Global error handling is now active!</strong>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>✓ <strong>Required field validation</strong> - All mandatory fields are checked</li>
                <li>✓ <strong>Email format validation</strong> - Valid email patterns required</li>
                <li>✓ <strong>Phone number validation</strong> - Accepts 10-15 digit phone numbers</li>
                <li>✓ <strong>Min/Max length validation</strong> - Character limits enforced</li>
                <li>✓ <strong>Real-time error feedback</strong> - Errors appear on blur</li>
                <li>✓ <strong>Disabled submit during processing</strong> - Prevents duplicate submissions</li>
                <li>✓ <strong>Success/Error messages</strong> - Clear feedback after submission</li>
                <li className="text-green-700">🆕 <strong>Global error boundary</strong> - Catches unexpected React errors</li>
                <li className="text-green-700">🆕 <strong>Network error handling</strong> - Graceful API failure messages</li>
                <li className="text-green-700">🆕 <strong>Offline detection</strong> - Shows banner when connection is lost</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="book-session" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-5">
            <TabsTrigger value="book-session">Book Session</TabsTrigger>
            <TabsTrigger value="volunteer">Volunteer</TabsTrigger>
            <TabsTrigger value="contact">Contact Us</TabsTrigger>
            <TabsTrigger value="career">Careers</TabsTrigger>
            <TabsTrigger value="error-testing">Error Testing</TabsTrigger>
          </TabsList>

          <TabsContent value="book-session" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <BookSessionForm />
            </div>
          </TabsContent>

          <TabsContent value="volunteer" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <VolunteerForm />
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <ContactForm />
            </div>
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <CareerApplicationForm />
            </div>
          </TabsContent>

          <TabsContent value="error-testing" className="space-y-6">
            <div className="max-w-3xl mx-auto">
              <ErrorTestingDemo />
            </div>
          </TabsContent>

          <TabsContent value="card" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Card Skeleton (for Blogs, Events)</h3>
              {isLoading ? (
                <SkeletonLoader variant="card" count={3} className="grid grid-cols-1 md:grid-cols-3 gap-4" />
              ) : showEmpty ? (
                <EmptyState
                  title="No blogs found"
                  description="Get started by creating your first blog post to share with your audience."
                  ctaText="Create Blog"
                  ctaAction={() => alert("Create Blog clicked!")}
                />
              ) : (
                <div className="p-8 border-2 border-dashed rounded-lg text-center text-muted-foreground">
                  Click "Demo Skeleton Loaders" or "Demo Empty States" to see components
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="list" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">List Skeleton (for Sessions, Events)</h3>
              {isLoading ? (
                <SkeletonLoader variant="list" count={4} />
              ) : showEmpty ? (
                <EmptyState
                  title="No sessions available"
                  description="There are no upcoming sessions scheduled. Check back later or create a new session."
                  ctaText="Schedule Session"
                  ctaAction={() => alert("Schedule Session clicked!")}
                />
              ) : (
                <div className="p-8 border-2 border-dashed rounded-lg text-center text-muted-foreground">
                  Click "Demo Skeleton Loaders" or "Demo Empty States" to see components
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="table" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Table Skeleton (for Admin Tables)</h3>
              {isLoading ? (
                <SkeletonLoader variant="table" count={1} />
              ) : showEmpty ? (
                <EmptyState
                  title="No records found"
                  description="The table is empty. Add new records to get started with managing your data."
                  ctaText="Add Record"
                  ctaAction={() => alert("Add Record clicked!")}
                />
              ) : (
                <div className="p-8 border-2 border-dashed rounded-lg text-center text-muted-foreground">
                  Click "Demo Skeleton Loaders" or "Demo Empty States" to see components
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="form" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Form Skeleton (for Create/Edit Forms)</h3>
              {isLoading ? (
                <div className="max-w-2xl">
                  <SkeletonLoader variant="form" count={1} />
                </div>
              ) : showEmpty ? (
                <EmptyState
                  title="Form not available"
                  description="The form you're looking for is currently unavailable. Please try again later."
                  ctaText="Go Back"
                  ctaAction={() => alert("Go Back clicked!")}
                />
              ) : (
                <div className="p-8 border-2 border-dashed rounded-lg text-center text-muted-foreground">
                  Click "Demo Skeleton Loaders" or "Demo Empty States" to see components
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Usage Instructions */}
        <div className="mt-12 p-6 bg-muted rounded-lg">
          <h3 className="text-lg font-semibold mb-3">Usage Instructions</h3>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-medium mb-2">SkeletonLoader Component:</p>
              <pre className="bg-background p-3 rounded border overflow-x-auto">
                {`<SkeletonLoader variant="card" count={3} />\n<SkeletonLoader variant="list" count={5} />\n<SkeletonLoader variant="table" count={1} />\n<SkeletonLoader variant="form" count={1} />`}
              </pre>
            </div>
            <div>
              <p className="font-medium mb-2">EmptyState Component:</p>
              <pre className="bg-background p-3 rounded border overflow-x-auto">
                {`<EmptyState\n  title="No data found"\n  description="Get started by adding items"\n  ctaText="Add Item"\n  ctaAction={() => handleAction()}\n/>`}
              </pre>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <BrowserRouter>
          <OfflineDetector />
          <Toaster richColors closeButton position="top-center" />
          <Routes>
            <Route path="/" element={<Home />}>
              <Route index element={<Home />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </ErrorBoundary>
  );
}

export default App;
