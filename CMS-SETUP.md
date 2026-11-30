# CMS development setup
The main branch is unchanged. Use the official Payload Cloudflare D1 template as the foundation: https://github.com/payloadcms/payload/tree/main/templates/with-cloudflare-d1
Payload's official template currently specifies Paid Workers; do not activate billing without owner approval. Local development is free.
Run npx create-payload-app@latest cms --template with-cloudflare-d1 in a local checkout of this branch, then integrate the existing index.html design and the collection definitions in cms-plan/collections.ts. Follow the generated template's version-specific instructions. Do not deploy until dependencies, migrations, admin bootstrap protection and tests pass.
Public booking and partner forms remain fictional demos. Protect admin and API endpoints with authentication and Cloudflare Access before first public deployment. Never commit secrets.
