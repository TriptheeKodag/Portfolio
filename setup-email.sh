#!/bin/bash

echo "🚀 Email Setup Helper"
echo "===================="
echo ""
echo "To enable email sending, you need a Web3Forms access key."
echo ""
echo "Steps:"
echo "1. Go to: https://web3forms.com/"
echo "2. Click 'Create Your Access Key'"
echo "3. Enter email: tripthee.k.dev@gmail.com"
echo "4. Verify your email"
echo "5. Copy your access key"
echo ""
read -p "Paste your Web3Forms access key here: " ACCESS_KEY
echo ""

if [ -z "$ACCESS_KEY" ]; then
    echo "❌ No access key provided. Exiting."
    exit 1
fi

echo "NEXT_PUBLIC_WEB3FORMS_KEY=$ACCESS_KEY" > .env.local

echo "✅ .env.local file created!"
echo ""
echo "Next steps:"
echo "1. Restart your dev server (Ctrl+C then 'npm run dev')"
echo "2. Test your contact form"
echo "3. Check tripthee.k.dev@gmail.com for emails!"
echo ""
echo "🎉 Setup complete!"
