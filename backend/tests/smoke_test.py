import httpx
import sys

def test_health():
    try:
        response = httpx.get("http://localhost:8000/health")
        if response.status_code == 200:
            print("SUCCESS: Health check passed")
            return True
        else:
            print(f"FAILURE: Health check returned {response.status_code}")
            return False
    except Exception as e:
        print(f"FAILURE: Could not connect to API: {e}")
        return False

def test_root():
    try:
        response = httpx.get("http://localhost:8000/")
        if response.status_code == 200:
            print("SUCCESS: Root endpoint passed")
            return True
        else:
            print(f"FAILURE: Root endpoint returned {response.status_code}")
            return False
    except Exception as e:
        print(f"FAILURE: Could not connect to API: {e}")
        return False

if __name__ == "__main__":
    print("Running smoke tests...")
    h = test_health()
    r = test_root()
    if h and r:
        print("\nAll smoke tests passed!")
        sys.exit(0)
    else:
        print("\nSome tests failed. Make sure the server is running on http://localhost:8000")
        sys.exit(1)
