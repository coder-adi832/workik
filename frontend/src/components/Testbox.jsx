import React, { useState } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';

// Helper to guess tech stack from file extension
const getTechStack = (filename = '') => {
  const ext = filename.split('.').pop();
  switch (ext) {
    case 'js':
    case 'jsx':
      return 'JavaScript/React';
    case 'ts':
    case 'tsx':
      return 'TypeScript/React';
    case 'py':
      return 'Python';
    case 'java':
      return 'Java';
    case 'rb':
      return 'Ruby';
    case 'php':
      return 'PHP';
    case 'go':
      return 'Go';
    case 'cpp':
    case 'cc':
    case 'cxx':
    case 'c':
      return 'C/C++';
    case 'cs':
      return 'C#';
    case 'html':
      return 'HTML';
    case 'css':
      return 'CSS';
    case 'json':
      return 'JSON';
    case 'md':
      return 'Markdown';
    case 'sh':
      return 'Shell Script';
    default:
      return 'Unknown';
  }
};

const generateTestCases = (techStack, fileName, fileContent) => {
  if (!fileName || !fileContent) return 'No file selected.';
  const baseName = fileName.replace(/\.[^.]+$/, '');

  switch (techStack) {
    case 'JavaScript/React':
    case 'TypeScript/React':
      return `// Jest + React Testing Library Example Tests

import { render, screen, fireEvent } from '@testing-library/react';
import ${baseName} from './${fileName}';

test('renders component without crashing', () => {
  render(<App />);
  expect(screen.getByText(/Hello World/i)).toBeInTheDocument();
});

test('displays expected text', () => {
  render(<${baseName} />);
  expect(screen.getByText(/expected text/i)).toBeInTheDocument();
});

test('handles button click', () => {
  render(<${baseName} />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText(/clicked/i)).toBeInTheDocument();
});

test('matches snapshot', () => {
  const { asFragment } = render(<${baseName} />);
  expect(asFragment()).toMatchSnapshot();
});

test('renders with given props', () => {
  render(<${baseName} title="Test Title" />);
  expect(screen.getByText(/test title/i)).toBeInTheDocument();
});`;

    case 'Python':
      return `# Pytest Example Tests

def test_basic_truth():
    assert True

def test_sum():
    assert 1 + 1 == 2

def test_string_contains():
    assert "hello" in "hello world"

def test_list_length():
    assert len([1, 2, 3]) == 3

def test_dictionary_lookup():
    data = {"key": "value"}
    assert data["key"] == "value"`;

    case 'Java':
      return `// JUnit Example Tests

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class ${baseName}Test {

    @Test
    void testBasicTruth() {
        assertTrue(true);
    }

    @Test
    void testAddition() {
        assertEquals(4, 2 + 2);
    }

    @Test
    void testStringContains() {
        assertTrue("Hello World".contains("Hello"));
    }

    @Test
    void testArrayLength() {
        int[] arr = {1, 2, 3};
        assertEquals(3, arr.length);
    }

    @Test
    void testObjectNotNull() {
        Object obj = new Object();
        assertNotNull(obj);
    }
}`;

    case 'C/C++':
      return `// Google Test Example Tests
#include <gtest/gtest.h>

TEST(SampleTest, TrueIsTrue) {
  EXPECT_TRUE(true);
}

TEST(SampleTest, Addition) {
  EXPECT_EQ(2 + 2, 4);
}

TEST(SampleTest, StringComparison) {
  EXPECT_EQ(std::string("hello"), std::string("hello"));
}

TEST(SampleTest, VectorSize) {
  std::vector<int> v = {1, 2, 3};
  EXPECT_EQ(v.size(), 3);
}

TEST(SampleTest, GreaterCheck) {
  EXPECT_GT(5, 3);
}`;

    case 'C#':
      return `// NUnit Example Tests
using NUnit.Framework;

[TestFixture]
public class ${baseName}Test {

    [Test]
    public void TestTrue() {
        Assert.IsTrue(true);
    }

    [Test]
    public void TestAddition() {
        Assert.AreEqual(4, 2 + 2);
    }

    [Test]
    public void TestStringContains() {
        Assert.IsTrue("Hello World".Contains("Hello"));
    }

    [Test]
    public void TestListCount() {
        var list = new List<int> {1, 2, 3};
        Assert.AreEqual(3, list.Count);
    }

    [Test]
    public void TestNotNull() {
        object obj = new object();
        Assert.NotNull(obj);
    }
}`;

    case 'Go':
      return `// Go test Example
package main

import "testing"

func TestTrue(t *testing.T) {
    if !true {
        t.Error("Expected true")
    }
}

func TestAddition(t *testing.T) {
    if 2+2 != 4 {
        t.Error("Expected 4")
    }
}

func TestStringContains(t *testing.T) {
    if !strings.Contains("hello world", "hello") {
        t.Error("Expected substring")
    }
}

func TestSliceLength(t *testing.T) {
    s := []int{1, 2, 3}
    if len(s) != 3 {
        t.Error("Expected length 3")
    }
}

func TestMapKey(t *testing.T) {
    m := map[string]string{"key": "value"}
    if m["key"] != "value" {
        t.Error("Expected value 'value'")
    }
}`;

    case 'PHP':
      return `// PHPUnit Example Tests
<?php
use PHPUnit\\Framework\\TestCase;

class SampleTest extends TestCase {

  public function testTrue() {
    $this->assertTrue(true);
  }

  public function testAddition() {
    $this->assertEquals(4, 2 + 2);
  }

  public function testStringContains() {
    $this->assertStringContainsString("Hello", "Hello World");
  }

  public function testArrayCount() {
    $this->assertCount(3, [1, 2, 3]);
  }

  public function testNotNull() {
    $this->assertNotNull(new stdClass());
  }
}
?>`;

    case 'Ruby':
      return `# RSpec Example Tests

describe 'Sample' do
  it 'true is true' do
    expect(true).to eq(true)
  end

  it 'adds numbers' do
    expect(2 + 2).to eq(4)
  end

  it 'contains substring' do
    expect('Hello World').to include('Hello')
  end

  it 'checks array length' do
    expect([1, 2, 3].length).to eq(3)
  end

  it 'object is not nil' do
    expect(Object.new).not_to be_nil
  end
end`;

    case 'HTML':
      return `<!-- HTML Test Cases Suggestions -->
<!-- 1. Validate HTML structure using W3C Validator -->
<!-- 2. Check accessibility using axe-core -->
<!-- 3. Test UI rendering in multiple browsers -->
<!-- 4. Use Selenium to assert elements exist -->
<!-- 5. Use Cypress to simulate user interactions -->`;

    case 'CSS':
      return `/* CSS Test Cases Suggestions */
 /* 1. Visual regression test with Percy or BackstopJS */
 /* 2. Test responsive breakpoints */
 /* 3. Validate CSS syntax */
 /* 4. Ensure color contrast meets WCAG guidelines */
 /* 5. Test hover and focus states */`;

    case 'JSON':
      return `// JSON Test Cases Suggestions
// 1. Validate JSON schema
// 2. Ensure all required keys exist
// 3. Verify data types of values
// 4. Check for duplicate keys
// 5. Ensure JSON is parseable`;

    case 'Markdown':
      return `// Markdown Test Cases Suggestions
// 1. Validate correct heading hierarchy
// 2. Ensure links are valid
// 3. Check for image alt text
// 4. Verify code blocks are properly formatted
// 5. Spellcheck content`;

    case 'Shell Script':
      return `# Bats Example Tests

@test "true is true" {
  [ 1 -eq 1 ]
}

@test "addition" {
  [ $((2+2)) -eq 4 ]
}

@test "string contains" {
  [[ "hello world" == *"hello"* ]]
}

@test "file exists" {
  [ -f "/etc/passwd" ]
}

@test "directory exists" {
  [ -d "/tmp" ]
}`;

    default:
      return 'No test case template available for this file type.';
  }
};


const Testbox = ({ fileName, fileContent }) => {
  const techStack = getTechStack(fileName);
  const [testCases, setTestCases] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateTestCases = () => {
    const cases = generateTestCases(techStack, fileName, fileContent);
    setTestCases(cases);
    setSummary(null);
    setError(null);
  };

  const handleGenerateSummary = async () => {
    setLoading(true);
    setError(null);
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
      const url = `${backendUrl}/api/test-summary/${fileName}`; // ✅ fixed here
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ fileName, fileContent, testCases })
      });
      if (!res.ok) throw new Error('Failed to generate summary');
      const data = await res.json();
      setSummary(data.summary);
    } catch (err) {
      setError('Error generating summary.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToCode = () => {
    setTestCases(null);
    setSummary(null);
    setError(null);
  };

  return (
    <Paper sx={{ p: 3, bgcolor: 'rgba(30,41,59,0.9)', borderRadius: 2, boxShadow: 2, minHeight: 300, display: 'flex', flexDirection: 'column', height: '100%', width: '100%', alignItems: 'center' }}>
      <Box sx={{ mb: 2, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <Typography variant="h6" sx={{ color: '#a78bfa', fontWeight: 700 }}>
          {fileName || 'No file selected'}
        </Typography>
        <Typography variant="body2" sx={{ color: '#60a5fa', fontWeight: 500, textAlign: 'right' }}>
          {fileName ? `Tech Stack: ${techStack}` : ''}
        </Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          mb: 2,
          width: '90%',
          bgcolor: '#18181b',
          borderRadius: 1,
          p: 2,
          minHeight: 120,
          maxHeight: 400,
          mr: 2,
          overflow: 'auto',
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <Typography component="pre" sx={{ color: '#f1f5f9', fontFamily: 'monospace', fontSize: 14, whiteSpace: 'pre-wrap', wordBreak: 'break-all', m: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {error ? error :
            summary ? summary :
            testCases ? testCases :
            (fileContent || 'Select a file to view its content.')}
        </Typography>
        {loading && (
          <Typography sx={{ color: '#fbbf24', mt: 1 }}>Generating summary...</Typography>
        )}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', gap: 2 }}>
        {testCases === null ? (
          <Button variant="contained" color="secondary" sx={{ fontWeight: 600 }} disabled={!fileName} onClick={handleGenerateTestCases}>
            Generate Test Case
          </Button>
        ) : summary === null ? (
          <Button variant="contained" color="primary" sx={{ fontWeight: 600 }} onClick={handleGenerateSummary} disabled={loading}>
            Generate Summary
          </Button>
        ) : (
          <Button variant="outlined" color="primary" sx={{ fontWeight: 600 }} onClick={handleBackToCode}>
            Back to Code
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default Testbox;
