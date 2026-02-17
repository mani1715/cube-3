import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { SkeletonLoader, EmptyState } from "@/components/shared";
import { BookSessionForm, VolunteerForm, ContactForm, CareerApplicationForm } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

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
      <header className="border-b">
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
              <h1 className="text-2xl font-bold">Skeleton & Empty State Demo</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Component Demonstrations</h2>
          <p className="text-muted-foreground mb-6">
            These reusable components can be integrated into Blogs, Events, Sessions, and Admin pages.
          </p>
          
          <div className="flex gap-3 mb-8">
            <Button 
              onClick={handleLoadingDemo} 
              variant="default"
              data-testid="demo-loading-button"
            >
              {isLoading ? "Loading..." : "Demo Skeleton Loaders"}
            </Button>
            <Button 
              onClick={handleEmptyStateDemo} 
              variant="outline"
              data-testid="demo-empty-button"
            >
              {showEmpty ? "Hide" : "Demo"} Empty States
            </Button>
          </div>
        </div>

        <Tabs defaultValue="card" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="card">Card Variant</TabsTrigger>
            <TabsTrigger value="list">List Variant</TabsTrigger>
            <TabsTrigger value="table">Table Variant</TabsTrigger>
            <TabsTrigger value="form">Form Variant</TabsTrigger>
          </TabsList>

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
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
