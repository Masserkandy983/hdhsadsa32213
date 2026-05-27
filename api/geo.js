const https = require('https');

module.exports = async function(req, res) {
    try {
        const ip = req.headers['x-forwarded-for'] || 
                   req.connection?.remoteAddress || 
                   'unknown';

        const result = await new Promise((resolve) => {
            https.get('https://get.geojs.io/v1/ip/geo.json', (response) => {
                let data = '';
                response.on('data', (chunk) => { data += chunk; });
                response.on('end', () => {
                    try {
                        resolve(JSON.parse(data));
                    } catch (e) {
                        resolve(null);
                    }
                });
            }).on('error', () => {
                resolve(null);
            });
        });

        if (result) {
            return res.status(200).json({
                ip: result.ip || ip,
                country: result.country,
                city: result.city,
                region: result.region,
                timezone: result.timezone
            });
        }

        return res.status(200).json({ ip });
    } catch (err) {
        return res.status(500).json({ error: 'Failed to fetch geo info' });
    }
};
