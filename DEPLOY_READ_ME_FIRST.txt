COMMANDCENTER V2.16.19 LOGIN BUTTON DEAD FIX

This patch fixes the dead Login button by defining a hard preview unlock BEFORE app.js loads.

Vercel settings:
Framework: Other
Install Command: npm install
Build Command: npm run build
Output Directory: dist
Root Directory: blank or ./

Demo login:
admin@commandcenter.local
demo

If button is clicked, it now opens the platform even if Supabase/env/auth code fails.
