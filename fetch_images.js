const https = require('https');
const fs = require('fs');

async function searchYahooImage(query) {
    return new Promise((resolve, reject) => {
        const url = `https://images.search.yahoo.com/search/images?p=${encodeURIComponent(query)}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                // Find tse thumbnail or yimg
                // Example: src="https://tse2.mm.bing.net/th?q=Vega+Bolt+Helmet&amp;pid=Api..."
                const match = data.match(/src="(https:\/\/tse[0-9]\.mm\.bing\.net\/th\?id=[^"&]+|https:\/\/tse[0-9]\.mm\.bing\.net\/th\?q=[^"]+)"/);
                if (match && match[1]) {
                    // Fix HTML entities
                    const cleanUrl = match[1].replace(/&amp;/g, '&');
                    resolve(cleanUrl);
                } else {
                    const altMatch = data.match(/src="(https:\/\/[^"]+\.jpg)"/);
                    if (altMatch && altMatch[1]) {
                        resolve(altMatch[1]);
                    } else {
                        resolve(null);
                    }
                }
            });
        }).on('error', reject);
    });
}

async function updateHelmets() {
    const filePath = 'src/data/helmets.ts';
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // We want to replace the image constants at the top
    const regex = /const (.*?_IMG) = "(.*?)";/g;
    let match;
    const matches = [];
    while ((match = regex.exec(content)) !== null) {
        if (match[2].includes('pollinations.ai')) {
            matches.push({ name: match[1], url: match[2] });
        }
    }
    
    console.log(`Found ${matches.length} constants to update.`);
    
    for (const m of matches) {
        // Derive search query from constant name (e.g. VEGA_BOLT_IMG -> Vega Bolt Helmet)
        let query = m.name.replace(/_IMG$/, '').replace(/_/g, ' ').toLowerCase();
        query = query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') + ' Helmet';
        
        console.log(`Searching for: ${query}`);
        try {
            let newUrl = await searchYahooImage(query);
            if (newUrl) {
                console.log(`Found: ${newUrl}`);
                content = content.replace(`const ${m.name} = "${m.url}";`, `const ${m.name} = "${newUrl}";`);
            } else {
                console.log(`No image found for ${query}`);
            }
        } catch (e) {
            console.error(`Error for ${query}: ${e.message}`);
        }
        
        // delay to avoid rate limits
        await new Promise(r => setTimeout(r, 1000));
    }
    
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log("Done updating helmets.ts");
}

updateHelmets();
