"""
SARA Business Solutions API Tests
Tests all core API endpoints for the SARA enterprise website
"""
import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthEndpoints:
    """Health check endpoint tests"""
    
    def test_root_endpoint(self):
        """Test API root returns healthy status"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "message" in data
        print("✓ Root endpoint healthy")
    
    def test_health_endpoint(self):
        """Test dedicated health endpoint"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "timestamp" in data
        print("✓ Health endpoint working")


class TestAuthEndpoints:
    """Authentication system tests"""
    
    def test_admin_login_success(self):
        """Test admin login with valid credentials"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "admin",
            "password": "sara@admin2024"
        })
        assert response.status_code == 200
        data = response.json()
        assert "token" in data
        assert "user" in data
        assert data["user"]["username"] == "admin"
        assert data["user"]["role"] == "admin"
        print("✓ Admin login successful")
    
    def test_admin_login_invalid_credentials(self):
        """Test login fails with invalid credentials"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "admin",
            "password": "wrong_password"
        })
        assert response.status_code == 401
        print("✓ Invalid credentials correctly rejected")
    
    def test_token_validation(self):
        """Test token validation endpoint"""
        # First login to get token
        login_response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "admin",
            "password": "sara@admin2024"
        })
        token = login_response.json()["token"]
        
        # Validate token
        response = requests.get(
            f"{BASE_URL}/api/auth/validate",
            headers={"Authorization": f"Bearer {token}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["valid"] == True
        print("✓ Token validation working")


class TestLeadsEndpoints:
    """Lead management endpoint tests"""
    
    @pytest.fixture
    def auth_headers(self):
        """Get authenticated headers"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "admin",
            "password": "sara@admin2024"
        })
        token = response.json()["token"]
        return {"Authorization": f"Bearer {token}"}
    
    def test_create_lead_floating_form(self):
        """Test creating lead from floating form"""
        test_email = f"TEST_floating_{uuid.uuid4().hex[:8]}@example.com"
        response = requests.post(f"{BASE_URL}/api/leads", json={
            "name": "TEST Floating Form User",
            "email": test_email,
            "company": "Test Company",
            "phone": "+966123456789",
            "message": "Testing floating lead form",
            "source": "floating_form",
            "service_interest": "government"
        })
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "TEST Floating Form User"
        assert data["email"] == test_email
        assert data["source"] == "floating_form"
        assert data["service_interest"] == "government"
        assert "id" in data
        print("✓ Floating form lead created successfully")
    
    def test_create_lead_homepage_form(self):
        """Test creating lead from homepage form section"""
        test_email = f"TEST_homepage_{uuid.uuid4().hex[:8]}@example.com"
        response = requests.post(f"{BASE_URL}/api/leads", json={
            "name": "TEST Homepage Form User",
            "email": test_email,
            "company": "Test Corp",
            "phone": "+966987654321",
            "message": "Testing homepage lead form",
            "source": "homepage_form"
        })
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "TEST Homepage Form User"
        assert data["source"] == "homepage_form"
        assert data["status"] == "new"
        print("✓ Homepage form lead created successfully")
    
    def test_get_leads_authenticated(self, auth_headers):
        """Test fetching leads with authentication"""
        response = requests.get(
            f"{BASE_URL}/api/leads",
            headers=auth_headers
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Retrieved {len(data)} leads")
    
    def test_get_leads_unauthenticated(self):
        """Test that fetching leads without auth fails"""
        response = requests.get(f"{BASE_URL}/api/leads")
        assert response.status_code in [401, 403]
        print("✓ Unauthorized access correctly blocked")


class TestContactEndpoint:
    """Contact form endpoint tests"""
    
    def test_contact_form_submission(self):
        """Test contact form submission creates a lead"""
        test_email = f"TEST_contact_{uuid.uuid4().hex[:8]}@example.com"
        response = requests.post(f"{BASE_URL}/api/contact", json={
            "name": "TEST Contact User",
            "email": test_email,
            "message": "Testing contact form submission"
        })
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "lead_id" in data
        print("✓ Contact form submission successful")


class TestChatbotEndpoints:
    """Chatbot API tests with GPT-5.2 integration"""
    
    def test_chat_basic_message(self):
        """Test basic chatbot message"""
        response = requests.post(f"{BASE_URL}/api/chat", json={
            "message": "Hello"
        })
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        assert "session_id" in data
        assert len(data["response"]) > 0
        print("✓ Chatbot responds to basic message")
    
    def test_chat_services_query(self):
        """Test chatbot responds to services query"""
        response = requests.post(f"{BASE_URL}/api/chat", json={
            "message": "Tell me about your services"
        })
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        # GPT-5.2 should provide detailed service info
        assert len(data["response"]) > 50
        print("✓ Chatbot provides detailed service information")
    
    def test_chat_session_persistence(self):
        """Test chatbot maintains session"""
        # First message
        response1 = requests.post(f"{BASE_URL}/api/chat", json={
            "message": "Hello, I need help with HR"
        })
        session_id = response1.json()["session_id"]
        
        # Follow-up with same session
        response2 = requests.post(f"{BASE_URL}/api/chat", json={
            "message": "What about BAYZAT?",
            "session_id": session_id
        })
        assert response2.status_code == 200
        data = response2.json()
        assert data["session_id"] == session_id
        print("✓ Chat session persists correctly")
    
    def test_chat_history_retrieval(self):
        """Test chat history can be retrieved"""
        # Create a new session
        response = requests.post(f"{BASE_URL}/api/chat", json={
            "message": "Testing history retrieval"
        })
        session_id = response.json()["session_id"]
        
        # Get history
        history_response = requests.get(f"{BASE_URL}/api/chat/history/{session_id}")
        assert history_response.status_code == 200
        history = history_response.json()
        assert isinstance(history, list)
        assert len(history) >= 1
        print("✓ Chat history retrieval working")


class TestNewsletterEndpoints:
    """Newsletter subscription tests"""
    
    def test_newsletter_subscribe(self):
        """Test newsletter subscription"""
        test_email = f"TEST_news_{uuid.uuid4().hex[:8]}@example.com"
        response = requests.post(f"{BASE_URL}/api/newsletter/subscribe", json={
            "email": test_email
        })
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "new"
        print("✓ Newsletter subscription successful")
    
    def test_newsletter_duplicate_subscription(self):
        """Test duplicate subscription returns existing status"""
        test_email = f"TEST_dup_{uuid.uuid4().hex[:8]}@example.com"
        
        # First subscription
        requests.post(f"{BASE_URL}/api/newsletter/subscribe", json={
            "email": test_email
        })
        
        # Second subscription attempt
        response = requests.post(f"{BASE_URL}/api/newsletter/subscribe", json={
            "email": test_email
        })
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "existing"
        print("✓ Duplicate subscription handled correctly")


class TestWizardEndpoint:
    """Service wizard recommendation tests"""
    
    def test_wizard_government_recommendation(self):
        """Test wizard recommends government services"""
        response = requests.post(f"{BASE_URL}/api/wizard/recommend", json={
            "area": "government",
            "company_size": "medium",
            "challenge": "compliance"
        })
        assert response.status_code == 200
        data = response.json()
        assert "recommended_services" in data
        assert "muqeem" in data["recommended_services"]
        print("✓ Wizard recommends government services")
    
    def test_wizard_hr_recommendation(self):
        """Test wizard recommends HR services"""
        response = requests.post(f"{BASE_URL}/api/wizard/recommend", json={
            "area": "hr",
            "company_size": "large",
            "challenge": "workforce"
        })
        assert response.status_code == 200
        data = response.json()
        assert "bayzat" in data["recommended_services"]
        print("✓ Wizard recommends HR services")
    
    def test_wizard_ai_recommendation_large_company(self):
        """Test wizard adds AI for large companies"""
        response = requests.post(f"{BASE_URL}/api/wizard/recommend", json={
            "area": "fleet",
            "company_size": "large",
            "challenge": "efficiency"
        })
        assert response.status_code == 200
        data = response.json()
        assert "kaleem" in data["recommended_services"]
        print("✓ Wizard adds AI for large companies")


class TestAnalyticsEndpoint:
    """Analytics dashboard tests"""
    
    @pytest.fixture
    def auth_headers(self):
        """Get authenticated headers"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "admin",
            "password": "sara@admin2024"
        })
        token = response.json()["token"]
        return {"Authorization": f"Bearer {token}"}
    
    def test_analytics_authenticated(self, auth_headers):
        """Test analytics endpoint with authentication"""
        response = requests.get(
            f"{BASE_URL}/api/analytics",
            headers=auth_headers
        )
        assert response.status_code == 200
        data = response.json()
        assert "total_leads" in data
        assert "leads_by_source" in data
        assert "leads_by_status" in data
        assert "conversion_rate" in data
        print("✓ Analytics endpoint returning data")
    
    def test_analytics_unauthenticated(self):
        """Test analytics requires authentication"""
        response = requests.get(f"{BASE_URL}/api/analytics")
        assert response.status_code in [401, 403]
        print("✓ Analytics requires authentication")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
