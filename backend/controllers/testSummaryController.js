const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Map extensions to tech stack
const techMap = {
  js: 'JavaScript/React',
  jsx: 'JavaScript/React',
  ts: 'TypeScript/React',
  tsx: 'TypeScript/React',
  py: 'Python',
  java: 'Java',
  cpp: 'C/C++',
  cc: 'C/C++',
  cxx: 'C/C++',
  c: 'C/C++',
  cs: 'C#',
  go: 'Go',
  php: 'PHP',
  rb: 'Ruby',
  sh: 'Shell Script'
};

// Get test run command
function getTestCommand(techStack, tempFilePath) {
  switch (techStack) {
    case 'JavaScript/React':
    case 'TypeScript/React':
      return `npx jest --runInBand ${tempFilePath}`;
    case 'Python':
      return `pytest -q ${tempFilePath} --disable-warnings --maxfail=5`;
    case 'Java':
      return `javac ${tempFilePath} && java org.junit.runner.JUnitCore ${path.basename(tempFilePath, '.java')}`;
    case 'C/C++':
      return `g++ -std=c++17 -lgtest -pthread ${tempFilePath} -o test_exe && ./test_exe`;
    case 'C#':
      return `dotnet test ${tempFilePath}`;
    case 'Go':
      return `go test ${tempFilePath} -v`;
    case 'PHP':
      return `phpunit ${tempFilePath}`;
    case 'Ruby':
      return `rspec ${tempFilePath}`;
    case 'Shell Script':
      return `bats ${tempFilePath}`;
    default:
      return null;
  }
}

// POST /api/test-summary/:name
exports.getTestSummary = async (req, res) => {
  try {
    console.log('BODY:', req.body);
    const { fileName, fileContent, testCases } = req.body;

    if (!fileName || !fileContent || !testCases) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Detect tech stack from extension
    const ext = fileName.split('.').pop();
    const techStack = techMap[ext] || 'Unknown';

    // Save test cases to temp file
    const tempDir = path.join(__dirname, '../temp');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

    let tempFilePath;
    if (techStack === 'JavaScript/React') {
      tempFilePath = path.join(tempDir, `test_${Date.now()}.test.jsx`);
    } else if (techStack === 'TypeScript/React') {
      tempFilePath = path.join(tempDir, `test_${Date.now()}.test.tsx`);
    } else {
      tempFilePath = path.join(tempDir, `test_${Date.now()}.${ext}`);
    }

    fs.writeFileSync(tempFilePath, testCases);

    // Get command for this tech stack
    const command = getTestCommand(techStack, tempFilePath);
    if (!command) {
      return res.json({ summary: `❌ No test runner available for ${techStack}.` });
    }

    // Run tests
    exec(command, { cwd: process.cwd() }, (err, stdout, stderr) => {
      if (err) {
        return res.json({
          summary: `❌ Test run failed.\n\n${stderr || stdout}`
        });
      }

      // Short summary
      const output = stdout || stderr || 'No output';
      const lines = output.split('\n').slice(0, 15).join('\n'); // limit lines
      res.json({
        summary: `✅ Test execution complete.\n\n${lines}`
      });
    });

  } catch (err) {
    console.error('Unexpected Error:', err.message);
    res.status(500).json({ error: 'Failed to run tests' });
  }
};
