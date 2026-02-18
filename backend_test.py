#!/usr/bin/env python3
"""
Backend API Testing for SARA Business Solutions
Tests all API endpoints for functionality and error handling
"""

import requests
import sys
import json
from datetime import datetime
import uuid

class SaraAPITester:
    def __init__(self, base_url="https://sara-business-hub.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        self.session_id = None

    def log_result(self, name, success, status_code=None, error=None):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED")
            if status_code:
                print(f"   Status: {status_code}")
            if error:
                print(f"   Error: {error}")
            self.failed_tests.append(f"{name}: {error}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if not endpoint.startswith('http') else endpoint
        
        # Default headers
        test_headers = {'Content-Type': 'application/json'}
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        if headers:
            test_headers.update(headers)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=30)  # Increased timeout for chatbot
            elif method == 'POST':
                # Use longer timeout for chat endpoint which involves AI processing
                timeout = 30 if 'chat' in endpoint else 10
                response = requests.post(url, json=data, headers=test_headers, timeout=timeout)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            self.log_result(name, success, response.status_code, 
                          None if success else f"Expected {expected_status}, got {response.status_code}")

            if success:
                try:
                    return True, response.json() if response.text else {}
                except:
                    return True, {}
            else:
                try:
                    error_data = response.json()
                    print(f"   Response: {error_data}")
                except:
                    print(f"   Response: {response.text}")
                return False, {}

        except requests.exceptions.Timeout:
            error = "Request timeout"
            self.log_result(name, False, None, error)
            return False, {}
        except requests.exceptions.ConnectionError:
            error = "Connection error - server may be down"
            self.log_result(name, False, None, error)
            return False, {}
        except Exception as e:
            error = f"Exception: {str(e)}"
            self.log_result(name, False, None, error)
            return False, {}

    def test_health_checks(self):
        """Test basic health endpoints"""
        print("\n" + "="*50)
        print("TESTING HEALTH ENDPOINTS")
        print("="*50)
        
        # Test root endpoint
        self.run_test("Root API Endpoint", "GET", "", 200)
        
        # Test health check
        self.run_test("Health Check", "GET", "health", 200)

    def test_authentication(self):
        """Test authentication endpoints"""
        print("\n" + "="*50)
        print("TESTING AUTHENTICATION")
        print("="*50)
        
        # Test login with correct credentials
        success, response = self.run_test(
            "Admin Login (Valid Credentials)",
            "POST",
            "auth/login",
            200,
            data={"username": "admin", "password": "sara@admin2024"}
        )
        
        if success and 'token' in response:
            self.token = response['token']
            print(f"   ✅ Token acquired: {self.token[:20]}...")
        else:
            print("   ❌ Failed to get authentication token")
            return False

        # Test login with invalid credentials
        self.run_test(
            "Admin Login (Invalid Credentials)",
            "POST",
            "auth/login",
            401,
            data={"username": "wrong", "password": "wrong"}
        )

        # Test token validation
        if self.token:
            self.run_test(
                "Token Validation",
                "GET",
                "auth/validate",
                200
            )
        
        return True

    def test_leads_crud(self):
        """Test leads CRUD operations"""
        print("\n" + "="*50)
        print("TESTING LEADS CRUD OPERATIONS")
        print("="*50)
        
        if not self.token:
            print("❌ No authentication token - skipping leads tests")
            return
        
        # Create a test lead
        test_lead_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": f"test{datetime.now().strftime('%H%M%S')}@example.com",
            "company": "Test Company",
            "phone": "+966501234567",
            "message": "Test message for API testing",
            "source": "api_test",
            "service_interest": "MUQEEM"
        }
        
        success, lead_response = self.run_test(
            "Create Lead",
            "POST",
            "leads",
            200,  # According to the code, it should return 200, not 201
            data=test_lead_data
        )
        
        lead_id = None
        if success and 'id' in lead_response:
            lead_id = lead_response['id']
            print(f"   ✅ Lead created with ID: {lead_id}")
        
        # Get all leads
        self.run_test(
            "Get All Leads",
            "GET",
            "leads",
            200
        )
        
        # Get leads with filters
        self.run_test(
            "Get Leads by Status",
            "GET",
            "leads?status=new",
            200
        )
        
        self.run_test(
            "Get Leads by Source",
            "GET",
            "leads?source=api_test",
            200
        )
        
        # Update lead status if we have a lead ID
        if lead_id:
            # The update endpoint expects status as a query parameter
            success, _ = self.run_test(
                "Update Lead Status",
                "PATCH",
                f"leads/{lead_id}?status=contacted",
                200
            )
            
            # Delete the test lead
            self.run_test(
                "Delete Lead",
                "DELETE",
                f"leads/{lead_id}",
                200
            )

    def test_contact_form(self):
        """Test contact form submission"""
        print("\n" + "="*50)
        print("TESTING CONTACT FORM")
        print("="*50)
        
        contact_data = {
            "name": f"Contact Test {datetime.now().strftime('%H%M%S')}",
            "email": f"contact{datetime.now().strftime('%H%M%S')}@example.com",
            "company": "Test Company",
            "phone": "+966501234567",
            "message": "Test contact form submission",
            "service_interest": "General Inquiry"
        }
        
        self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            200,
            data=contact_data
        )

    def test_chatbot(self):
        """Test chatbot functionality"""
        print("\n" + "="*50)
        print("TESTING CHATBOT")
        print("="*50)
        
        # Test basic chat message
        chat_data = {
            "message": "Hello, can you tell me about MUQEEM services?",
            "session_id": None
        }
        
        success, chat_response = self.run_test(
            "Chatbot Message",
            "POST",
            "chat",
            200,
            data=chat_data
        )
        
        if success and 'session_id' in chat_response:
            self.session_id = chat_response['session_id']
            print(f"   ✅ Chat session created: {self.session_id}")
            
            # Test follow-up message with session
            follow_up_data = {
                "message": "What about BAYZAT HR services?",
                "session_id": self.session_id
            }
            
            self.run_test(
                "Chatbot Follow-up Message",
                "POST",
                "chat",
                200,
                data=follow_up_data
            )
            
            # Test chat history retrieval
            self.run_test(
                "Chat History",
                "GET",
                f"chat/history/{self.session_id}",
                200
            )

    def test_analytics(self):
        """Test analytics endpoints"""
        print("\n" + "="*50)
        print("TESTING ANALYTICS")
        print("="*50)
        
        if not self.token:
            print("❌ No authentication token - skipping analytics tests")
            return
        
        self.run_test(
            "Analytics Dashboard",
            "GET",
            "analytics",
            200
        )

    def test_newsletter(self):
        """Test newsletter functionality"""
        print("\n" + "="*50)
        print("TESTING NEWSLETTER")
        print("="*50)
        
        newsletter_data = {
            "email": f"newsletter{datetime.now().strftime('%H%M%S')}@example.com"
        }
        
        self.run_test(
            "Newsletter Subscription",
            "POST",
            "newsletter/subscribe",
            200,
            data=newsletter_data
        )
        
        if self.token:
            self.run_test(
                "Get Newsletter Subscribers",
                "GET",
                "newsletter/subscribers",
                200
            )

    def test_wizard(self):
        """Test solution wizard functionality"""
        print("\n" + "="*50)
        print("TESTING SOLUTION WIZARD")
        print("="*50)
        
        wizard_data = {
            "area": "government",
            "company_size": "large",
            "challenge": "compliance"
        }
        
        self.run_test(
            "Wizard Recommendations",
            "POST",
            "wizard/recommend",
            200,
            data=wizard_data
        )

    def print_summary(self):
        """Print test summary"""
        print("\n" + "="*60)
        print("TEST SUMMARY")
        print("="*60)
        print(f"📊 Total tests: {self.tests_run}")
        print(f"✅ Passed: {self.tests_passed}")
        print(f"❌ Failed: {len(self.failed_tests)}")
        print(f"📈 Success rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ FAILED TESTS:")
            for i, failed_test in enumerate(self.failed_tests, 1):
                print(f"   {i}. {failed_test}")
        
        print("\n" + "="*60)
        
        return len(self.failed_tests) == 0

def main():
    print("🚀 Starting SARA Business Solutions API Tests")
    print(f"⏰ Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    tester = SaraAPITester()
    
    # Run all test suites
    tester.test_health_checks()
    
    # Authentication is critical - if it fails, many other tests will fail
    auth_success = tester.test_authentication()
    
    tester.test_contact_form()
    tester.test_chatbot()
    tester.test_newsletter()
    tester.test_wizard()
    
    if auth_success:
        tester.test_leads_crud()
        tester.test_analytics()
    
    # Print summary
    all_passed = tester.print_summary()
    
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())