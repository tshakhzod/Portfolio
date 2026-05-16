require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '32kb' }));
app.use(express.static(__dirname));

async function sendTelegramMessage(text) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
        throw new Error('Telegram credentials not configured');
    }

    const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text,
                parse_mode: 'Markdown',
            }),
        }
    );

    if (!response.ok) {
        throw new Error('Telegram API error');
    }
}

function buildMessage(payload) {
    const {
        actionType = 'UNKNOWN',
        geoBlocked,
        ip,
        country,
        city,
        org,
        userAgent,
        language,
        screenWidth,
        screenHeight,
    } = payload;

    const timestamp = new Date().toLocaleString();

    if (geoBlocked) {
        return `
⚠️ *Portfolio Log [${actionType}] (Geoloc Blocked)*
━━━━━━━━━━━━━━━━━━
📱 *Device Info:* ${userAgent || 'Unknown'}
🖥 *Resolution:* ${screenWidth || '?'}x${screenHeight || '?'}
⏱ *Timestamp:* ${timestamp}
        `.trim();
    }

    return `
🚀 *Portfolio Log [${actionType}]*
━━━━━━━━━━━━━━━━━━
🌐 *IP Address:* \`${ip || 'Unknown'}\`
📍 *Location:* ${city || 'Unknown'}, ${country || 'Unknown'}
🏢 *Provider:* ${org || 'Unknown'}
📱 *Device Info:* ${userAgent || 'Unknown'}
🖥 *Resolution:* ${screenWidth || '?'}x${screenHeight || '?'}
🌍 *Language:* ${language || 'Unknown'}
⏱ *Timestamp:* ${timestamp}
━━━━━━━━━━━━━━━━━━
    `.trim();
}

function escapeMarkdown(text) {
    return String(text).replace(/([_*`[\]])/g, '\\$1');
}

function buildContactMessage({ fullName, phone, question }) {
    const timestamp = new Date().toLocaleString();
    const name = escapeMarkdown(fullName);
    const tel = escapeMarkdown(phone);
    const msg = escapeMarkdown(question);

    return `
📬 *Новая заявка с портфолио*
━━━━━━━━━━━━━━━━━━
👤 *ФИО:* ${name}
📞 *Телефон:* \`${tel}\`
💬 *Вопрос:*
${msg}
⏱ *Время:* ${timestamp}
━━━━━━━━━━━━━━━━━━
    `.trim();
}

app.post('/api/telemetry', async (req, res) => {
    try {
        await sendTelegramMessage(buildMessage(req.body));
        res.json({ ok: true });
    } catch {
        res.status(500).json({ error: 'Failed to send telemetry' });
    }
});

app.post('/api/contact', async (req, res) => {
    const fullName = String(req.body.fullName || '').trim();
    const phone = String(req.body.phone || '').trim();
    const question = String(req.body.question || '').trim();

    if (fullName.length < 2) {
        return res.status(400).json({ error: 'Invalid full name' });
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
        return res.status(400).json({ error: 'Invalid phone' });
    }

    if (question.length < 5) {
        return res.status(400).json({ error: 'Invalid question' });
    }

    try {
        await sendTelegramMessage(buildContactMessage({ fullName, phone, question }));
        res.json({ ok: true });
    } catch {
        res.status(500).json({ error: 'Failed to send contact request' });
    }
});

app.listen(PORT, () => {
    console.log(`Portfolio server: http://localhost:${PORT}`);
});
