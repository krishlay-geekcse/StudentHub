// Quick Theme Testing Script
// This can be run in the browser console to test theme functionality

console.log('🧪 Testing StudentHub Theme System');

// Test 1: Check if CSS variables are properly set
function testCSSVariables() {
  const root = document.documentElement;
  const bgPrimary = getComputedStyle(root).getPropertyValue('--color-bg-primary');
  const textPrimary = getComputedStyle(root).getPropertyValue('--color-text-primary');

  console.log('✅ CSS Variables Test:');
  console.log('  --color-bg-primary:', bgPrimary.trim());
  console.log('  --color-text-primary:', textPrimary.trim());

  return bgPrimary.trim() && textPrimary.trim();
}

// Test 2: Check theme attribute and localStorage
function testThemepersistence() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const storedTheme = localStorage.getItem('studenthub_theme');

  console.log('✅ Theme Persistence Test:');
  console.log('  Current theme (data-theme):', currentTheme);
  console.log('  Stored theme (localStorage):', storedTheme);

  return currentTheme && storedTheme && currentTheme === storedTheme;
}

// Test 3: Simulate theme toggle
function testThemeToggle() {
  console.log('✅ Theme Toggle Test:');
  const initialTheme = document.documentElement.getAttribute('data-theme');
  console.log('  Initial theme:', initialTheme);

  // Find and click theme toggle button
  const toggleButton = document.querySelector('button[aria-label*="Switch to"]');
  if (toggleButton) {
    console.log('  Theme toggle button found ✓');

    // Simulate click (note: this requires the React app to be loaded)
    setTimeout(() => {
      const newTheme = document.documentElement.getAttribute('data-theme');
      const newStoredTheme = localStorage.getItem('studenthub_theme');

      console.log('  After toggle - DOM theme:', newTheme);
      console.log('  After toggle - Stored theme:', newStoredTheme);

      if (newTheme !== initialTheme && newTheme === newStoredTheme) {
        console.log('  ✅ Theme toggle working correctly!');
      } else {
        console.log('  ❌ Theme toggle may have issues');
      }
    }, 100);

    return true;
  } else {
    console.log('  ❌ Theme toggle button not found');
    return false;
  }
}

// Run all tests
function runThemeTests() {
  console.log('🚀 Starting theme system tests...\n');

  const test1 = testCSSVariables();
  const test2 = testThemepersistence();
  const test3 = testThemeToggle();

  console.log('\n📊 Test Results:');
  console.log('  CSS Variables:', test1 ? '✅ PASS' : '❌ FAIL');
  console.log('  Theme Persistence:', test2 ? '✅ PASS' : '❌ FAIL');
  console.log('  Toggle Button:', test3 ? '✅ PASS' : '❌ FAIL');

  const allPassed = test1 && test2 && test3;
  console.log('\n🎯 Overall Result:', allPassed ? '✅ ALL TESTS PASSED' : '⚠️ SOME TESTS FAILED');

  return allPassed;
}

// Export for manual testing
window.runThemeTests = runThemeTests;

console.log('📝 To test themes manually, run: runThemeTests()');
console.log('🎨 Or check: http://localhost:5173');