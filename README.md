# www.dosimple.in

DoSimple Digital Services வெப்சைட். சாதாரண HTML, CSS. build எதுவும் வேண்டாம்.

## GitHub-ல் போடுவது

1. முதலில் பழைய repo-வை பாதுகாப்பா வைங்க: repo பக்கத்தில் **Code > Download ZIP**.
2. repo-ல் இருக்கிற பழைய வெப்சைட் ஃபைல்களை நீக்குங்க.
3. **Add file > Upload files**. இந்த ஃபோல்டருக்குள் இருக்கிற எல்லாத்தையும் (ஃபோல்டரை அல்ல) இழுத்து போடுங்க. **Commit changes**.
4. **Settings > Pages**:
   - Source: **Deploy from a branch**, Branch: **main**, Folder: **/ (root)**
   - Custom domain: **www.dosimple.in**
   - **Enforce HTTPS** டிக் இருக்கணும்
5. சில நிமிடம் கழித்து www.dosimple.in-ஐ திறங்க. பழையது தெரிந்தால் Ctrl + F5.

குறிப்பு: புள்ளியில் தொடங்கும் `.nojekyll`, `.well-known` ரெண்டும் சில கம்ப்யூட்டரில் மறைஞ்சிருக்கும் (Mac-ல் Cmd + Shift + . அழுத்தினா தெரியும்).
அது அப்லோடு ஆகலைன்னாலும் வெப்சைட் வேலை செய்யும்.

`CNAME` ஃபைலை நீக்க வேண்டாம். அது இல்லன்னா domain இணைப்பு போயிடும்.

## லைவ் ஆன பிறகு (SEO)

1. Google Search Console-ல் `https://www.dosimple.in/sitemap.xml` கொடுங்க.
2. Google Business Profile-ல் website லிங்கை சரிபாருங்க.
3. search.google.com/test/rich-results-ல் முகப்பு லிங்கை டெஸ்ட் பண்ணுங்க.

## பாதுகாப்பு

- server, database, login எதுவும் இல்லை. அதனால் ஹேக் பண்ண வாய்ப்பு ரொம்ப குறைவு.
- வெளி script எதுவும் ஓடாதபடி ஒவ்வொரு பக்கத்திலும் Content-Security-Policy இருக்கு.
  Google Analytics, Instagram feed மாதிரி வெளி code சேர்க்கணும்னா அந்த வரியையும் மாத்தணும்.
- GitHub அக்கௌண்ட்டுக்கும் domain அக்கௌண்ட்டுக்கும் two-step login கண்டிப்பா போடுங்க. பெரிய ஆபத்து அங்கேதான்.
- GitHub Settings > Pages-ல் domain-ஐ verify பண்ணுங்க. மத்தவங்க உங்க domain-ஐ எடுக்க முடியாது.
- `.well-known/security.txt` 30 டிசம்பர் 2027-ல் முடியும். அப்போ தேதியை மாத்துங்க.

## எடிட் பண்ண

DoSimple-Editor.html-ல் இந்த ஃபோல்டரை திறந்து மாத்தலாம்.
விலையை மாத்தினால் index.html, plans.html, website-development.html, ecommerce-websites.html,
start-online-business.html, llms.txt எல்லாத்திலும் மாத்துங்க.

## 3D முகப்பு

`3d/office.js` தான் கேமரா நகர்வு. படம் `images/office.webp`, ஆழம் `images/office-depth.png`.
இந்த ரெண்டும் ஒண்ணுக்கொண்ணு பொருந்தணும், அதனால் படத்தை மட்டும் மாத்த வேண்டாம்.
laptop screen, cards-ல் இருக்கிற எழுத்து index.html-ல் இருக்கு, Editor-ல் மாத்தலாம்.
3D ஓடாத போனில் அதே படம் சாதாரணமா வரும். Editor-ல் 3D ஓடாது, படமா தெரியும்.

## உள்ளூர் SEO, நீங்க பண்ண வேண்டியது

1. Google Business Profile: "Service areas"-ல் Kinathukadavu, Pollachi, Negamam, Coimbatore, Palakkad சேருங்க.
2. வேலை முடிஞ்ச ஒவ்வொரு கஸ்டமர்கிட்டயும் Google review கேளுங்க.
3. Search Console-ல் sitemap.xml-ஐ மறுபடி submit பண்ணுங்க.
4. Bing Webmaster Tools-லயும் sitemap கொடுங்க. சில AI தேடல்கள் Bing-ஐ பயன்படுத்துது.

## போட்டோக்கள்

எல்லாம் உண்மையான போட்டோ, Unsplash-ல் இருந்து. Unsplash License-ல் வணிகத்துக்கு இலவசம்.
மூல பக்கம்: unsplash.com/photos/ + கீழே உள்ள குறியீடு

hero 4x4eyP2mMAY, consulting Of_m3hMsoAA, freelancer _UVUzbC-kIM, machine sxtClAGwRck,
cctv-factory Wj4NOUI1g6Y, cctv yekGLpc3vro, packing MGaFENpDCsw, food XHTYqxrWOgw,
teaching TJTw4djEhGg, repair sMKUYIasyDM, backup vSprjjDbu60, website Hcfwew744z4,
shop Q6lJLndyw-4, analytics hpjSkU2UYSU, logo-design eVpZxkNY3bw, coimbatore E5egsk4eUQ0,
boutique udCX1mvNFos, desk FHnnjk1Yj7Y, boxes gthSas4oYC0, social bmUa09zy2ZQ,
network 40XgDxBfYXM, ads JKUTrJ4vK00

client- என்று தொடங்கும் படங்கள் அந்தந்த வெப்சைட்டின் screenshot.
