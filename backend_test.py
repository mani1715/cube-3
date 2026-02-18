import asyncio
import aiohttp
import json
import os
from typing import Dict, Any
from datetime import datetime

class BackendAPITester:
    def __init__(self):
        # Use local backend URL since external routing may not be ready
        self.base_url = "http://localhost:8001/api"
        self.test_results = {}
        
    async def make_request(self, method: str, endpoint: str, data: Dict[Any, Any] = None) -> Dict[str, Any]:
        """Make HTTP request and return response details"""
        url = f"{self.base_url}{endpoint}"
        
        async with aiohttp.ClientSession() as session:
            try:
                if method.upper() == "GET":
                    async with session.get(url) as response:
                        response_data = await response.text()
                        try:
                            response_json = json.loads(response_data)
                        except:
                            response_json = response_data
                        
                        return {
                            "status_code": response.status,
                            "response": response_json,
                            "success": response.status == 200
                        }
                        
                elif method.upper() == "POST":
                    headers = {"Content-Type": "application/json"}
                    async with session.post(url, json=data, headers=headers) as response:
                        response_data = await response.text()
                        try:
                            response_json = json.loads(response_data)
                        except:
                            response_json = response_data
                        
                        return {
                            "status_code": response.status,
                            "response": response_json,
                            "success": response.status == 200
                        }
                        
            except Exception as e:
                return {
                    "status_code": None,
                    "response": f"Request failed: {str(e)}",
                    "success": False,
                    "error": str(e)
                }
    
    async def test_root_endpoint(self):
        """Test GET /api/ - should return Hello World"""
        print("\n=== Testing Root Endpoint ===")
        result = await self.make_request("GET", "/")
        
        self.test_results["root_endpoint"] = result
        
        if result["success"] and isinstance(result["response"], dict) and result["response"].get("message") == "Hello World":
            print("✅ Root endpoint test PASSED")
            print(f"   Response: {result['response']}")
            return True
        else:
            print("❌ Root endpoint test FAILED")
            print(f"   Status: {result['status_code']}")
            print(f"   Response: {result['response']}")
            return False
    
    async def test_book_session_endpoint(self):
        """Test POST /api/book-session with valid data"""
        print("\n=== Testing Book Session Endpoint ===")
        
        test_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "phone": "+1-555-0123",
            "date": "2024-01-15",
            "time": "14:00",
            "notes": "Looking forward to the session"
        }
        
        result = await self.make_request("POST", "/book-session", test_data)
        self.test_results["book_session"] = result
        
        if result["success"] and isinstance(result["response"], dict):
            if result["response"].get("success") == True:
                print("✅ Book session endpoint test PASSED")
                print(f"   Response: {result['response']}")
                return True
        
        print("❌ Book session endpoint test FAILED")
        print(f"   Status: {result['status_code']}")
        print(f"   Response: {result['response']}")
        return False
    
    async def test_volunteer_endpoint(self):
        """Test POST /api/volunteer with valid data"""
        print("\n=== Testing Volunteer Endpoint ===")
        
        test_data = {
            "name": "Jane Smith",
            "email": "jane.smith@example.com",
            "phone": "+1-555-0456",
            "skills": "Teaching, Community Outreach",
            "availability": "Weekends",
            "message": "I'd love to help with your programs"
        }
        
        result = await self.make_request("POST", "/volunteer", test_data)
        self.test_results["volunteer"] = result
        
        if result["success"] and isinstance(result["response"], dict):
            if result["response"].get("success") == True:
                print("✅ Volunteer endpoint test PASSED")
                print(f"   Response: {result['response']}")
                return True
        
        print("❌ Volunteer endpoint test FAILED")
        print(f"   Status: {result['status_code']}")
        print(f"   Response: {result['response']}")
        return False
    
    async def test_contact_endpoint(self):
        """Test POST /api/contact with valid data"""
        print("\n=== Testing Contact Endpoint ===")
        
        test_data = {
            "name": "Alice Johnson",
            "email": "alice.johnson@example.com",
            "subject": "General Inquiry",
            "message": "I have a question about your services"
        }
        
        result = await self.make_request("POST", "/contact", test_data)
        self.test_results["contact"] = result
        
        if result["success"] and isinstance(result["response"], dict):
            if result["response"].get("success") == True:
                print("✅ Contact endpoint test PASSED")
                print(f"   Response: {result['response']}")
                return True
        
        print("❌ Contact endpoint test FAILED")
        print(f"   Status: {result['status_code']}")
        print(f"   Response: {result['response']}")
        return False
    
    async def test_career_application_endpoint(self):
        """Test POST /api/career-application with valid data"""
        print("\n=== Testing Career Application Endpoint ===")
        
        test_data = {
            "name": "Bob Wilson",
            "email": "bob.wilson@example.com",
            "phone": "+1-555-0789",
            "position": "Program Coordinator",
            "experience": "5 years in non-profit management",
            "resume_url": "https://example.com/resume.pdf",
            "cover_letter": "I am excited to contribute to your mission"
        }
        
        result = await self.make_request("POST", "/career-application", test_data)
        self.test_results["career_application"] = result
        
        if result["success"] and isinstance(result["response"], dict):
            if result["response"].get("success") == True:
                print("✅ Career application endpoint test PASSED")
                print(f"   Response: {result['response']}")
                return True
        
        print("❌ Career application endpoint test FAILED")
        print(f"   Status: {result['status_code']}")
        print(f"   Response: {result['response']}")
        return False
    
    async def test_status_endpoints(self):
        """Test status check endpoints"""
        print("\n=== Testing Status Endpoints ===")
        
        # Test POST /api/status
        status_data = {"client_name": "Test Client"}
        post_result = await self.make_request("POST", "/status", status_data)
        self.test_results["status_post"] = post_result
        
        if post_result["success"]:
            print("✅ POST /api/status test PASSED")
            print(f"   Response: {post_result['response']}")
        else:
            print("❌ POST /api/status test FAILED")
            print(f"   Status: {post_result['status_code']}")
            print(f"   Response: {post_result['response']}")
        
        # Test GET /api/status
        get_result = await self.make_request("GET", "/status")
        self.test_results["status_get"] = get_result
        
        if get_result["success"]:
            print("✅ GET /api/status test PASSED")
            print(f"   Response: {get_result['response']}")
        else:
            print("❌ GET /api/status test FAILED")
            print(f"   Status: {get_result['status_code']}")
            print(f"   Response: {get_result['response']}")
        
        return post_result["success"] and get_result["success"]
    
    async def test_non_existent_endpoint(self):
        """Test non-existent endpoint for proper 404 handling"""
        print("\n=== Testing Non-Existent Endpoint ===")
        
        result = await self.make_request("GET", "/non-existent")
        self.test_results["non_existent"] = result
        
        if result["status_code"] == 404:
            print("✅ 404 handling test PASSED")
            print(f"   Status: {result['status_code']}")
            print(f"   Response: {result['response']}")
            return True
        else:
            print("❌ 404 handling test FAILED")
            print(f"   Expected 404, got: {result['status_code']}")
            print(f"   Response: {result['response']}")
            return False
    
    async def run_all_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting Backend API Tests")
        print(f"Testing backend at: {self.base_url}")
        
        test_results = []
        
        # Test all endpoints
        test_results.append(await self.test_root_endpoint())
        test_results.append(await self.test_book_session_endpoint())
        test_results.append(await self.test_volunteer_endpoint())
        test_results.append(await self.test_contact_endpoint())
        test_results.append(await self.test_career_application_endpoint())
        test_results.append(await self.test_status_endpoints())
        test_results.append(await self.test_non_existent_endpoint())
        
        # Summary
        passed = sum(test_results)
        total = len(test_results)
        
        print(f"\n{'='*50}")
        print(f"BACKEND API TEST SUMMARY")
        print(f"{'='*50}")
        print(f"Total tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success rate: {(passed/total)*100:.1f}%")
        
        if passed == total:
            print("🎉 ALL BACKEND TESTS PASSED!")
        else:
            print("⚠️  Some tests failed - check logs above")
        
        return self.test_results

async def main():
    tester = BackendAPITester()
    results = await tester.run_all_tests()
    return results

if __name__ == "__main__":
    asyncio.run(main())