"use strict";
console.log('🚀 Debug Start Script Initializing...');
// Print Environment Variables (Sanitized)
const dbUrl = process.env.DATABASE_URL;
if (dbUrl) {
    console.log('✅ DATABASE_URL is defined.');
    // Show only protocol and host/port, hide credential
    const sanitized = dbUrl.replace(/:\/\/.*@/, '://***:***@');
    console.log('📍 Connection String:', sanitized);
}
else {
    console.error('❌ DATABASE_URL is MISSING inside the container!');
    console.log('ENV Keys present:', Object.keys(process.env).join(', '));
}
console.log('⏳ Importing main index...');
try {
    require('./index');
}
catch (err) {
    console.error('🔥 Crash during import:', err);
    process.exit(1);
}
