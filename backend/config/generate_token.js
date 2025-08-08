const crypto = require('crypto');

function generateSecure64BitToken() {
    const buffer = crypto.randomBytes(8); // 8 bytes = 64 bits
    return buffer.toString('hex');
}

module.exports = generateSecure64BitToken;