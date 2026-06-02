// Quick diagnostic script to check OpenAI API key configuration
require('dotenv').config();

console.log('\n🔍 Checking OpenAI API Key Configuration...\n');

// Check if API key exists
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
    console.log('❌ OPENAI_API_KEY is NOT set in environment variables');
    console.log('\n📝 To fix this:');
    console.log('1. Open backend/.env file');
    console.log('2. Add this line:');
    console.log('   OPENAI_API_KEY=your_actual_api_key_here');
    console.log('3. Make sure there are NO spaces around the = sign');
    console.log('4. Make sure there are NO quotes around the key');
    console.log('5. Restart your backend server\n');
    process.exit(1);
}

// Check API key format
if (apiKey.length < 20) {
    console.log('⚠️  WARNING: API key seems too short. OpenAI API keys are usually 51+ characters.');
    console.log(`   Your key length: ${apiKey.length} characters\n`);
}

if (apiKey.startsWith('sk-')) {
    console.log('✅ API key format looks correct (starts with sk-)');
} else {
    console.log('⚠️  WARNING: API key should start with "sk-"');
}

// Check for common issues
if (apiKey.includes(' ')) {
    console.log('❌ ERROR: API key contains spaces. Remove any spaces.');
}

if (apiKey.startsWith('"') || apiKey.startsWith("'")) {
    console.log('❌ ERROR: API key is wrapped in quotes. Remove quotes from .env file.');
}

if (apiKey === 'your_openai_api_key_here' || apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
    console.log('❌ ERROR: You need to replace the placeholder with your actual API key!');
}

console.log(`\n✅ OPENAI_API_KEY is set (${apiKey.length} characters)`);
console.log(`   First 10 chars: ${apiKey.substring(0, 10)}...`);
console.log(`   Last 4 chars: ...${apiKey.substring(apiKey.length - 4)}\n`);

// Test OpenAI client initialization
try {
    const OpenAI = require('openai');
    const client = new OpenAI({
        apiKey: apiKey,
    });
    console.log('✅ OpenAI client initialized successfully\n');
    console.log('💡 If quiz generation still fails, check:');
    console.log('   1. Your OpenAI account has credits/quota');
    console.log('   2. The API key has proper permissions');
    console.log('   3. You restarted the backend server after adding the key');
    console.log('   4. You are enrolled in the course');
    console.log('   5. Check backend console for specific error messages\n');
} catch (error) {
    console.log('❌ Error initializing OpenAI client:');
    console.log(`   ${error.message}\n`);
}

