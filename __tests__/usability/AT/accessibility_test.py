import requests
import unittest

class AccessibilityTest(unittest.TestCase):

    def test_accessibility(self):
        # URL of the web page to be tested
        url = '/Users/acsb/Downloads/Unit6Project/index.html'  # Replace with the URL of your web page

        # Send a request to WAVE API for accessibility testing
        response = requests.post('https://wave.webaim.org/api/request', data={'url': url, 'reporttype': 'json'})

        # Check if the request was successful
        self.assertEqual(response.status_code, 200, "Failed to send request to WAVE API")

        # Get the WAVE analysis result
        result = response.json()

        # Check for accessibility errors
        error_count = result.get('statistics', {}).get('errors', 0)
        self.assertEqual(error_count, 0, f"Accessibility issues found: {error_count}")

        # Check for missing alt attributes
        alt_issues = [item for item in result.get('categories', {}).get('alert', {}).get('items', []) if 'alt' 
                      in item.get('description', '').lower()]
        self.assertEqual(len(alt_issues), 0, f"Images with missing alt attributes found: {len(alt_issues)}")

        # Check for contrast issues
        contrast_issues = [item for item in result.get('categories', {}).get('contrast', {}).get('items', []) if 'contrast' 
                           in item.get('description', '').lower()]
        self.assertEqual(len(contrast_issues), 0, f"Contrast issues found: {len(contrast_issues)}")

if __name__ == "__main__":
    unittest.main()





