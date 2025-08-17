# Deployment Guide

This guide covers different ways to deploy your React Component Library and Storybook documentation.

## Quick Deployment Options

### 1. Vercel (Recommended for Storybook)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Build and deploy Storybook:
```bash
npm run build-storybook
vercel --prod storybook-static
```

### 2. Netlify

1. Build Storybook:
```bash
npm run build-storybook
```

2. Drag and drop the `storybook-static` folder to [Netlify Drop](https://app.netlify.com/drop)

### 3. GitHub Pages

1. Add to your package.json:
```json
{
  "homepage": "https://yourusername.github.io/your-repo-name",
  "scripts": {
    "deploy": "npm run build-storybook && npx gh-pages -d storybook-static"
  }
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run deploy
```

### 4. Chromatic (Official Storybook Hosting)

1. Install Chromatic:
```bash
npm install --save-dev chromatic
```

2. Get your project token from [Chromatic](https://www.chromatic.com/)

3. Deploy:
```bash
npx chromatic --project-token=<your-project-token>
```

## Component Library Deployment

### NPM Package

1. Update package.json:
```json
{
  "name": "@yourusername/component-library",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": ["dist"],
  "scripts": {
    "prepublishOnly": "npm run build"
  }
}
```

2. Build and publish:
```bash
npm run build
npm publish
```

### Private Registry

For private packages, configure your `.npmrc`:
```
registry=https://your-private-registry.com/
//your-private-registry.com/:_authToken=${NPM_TOKEN}
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Storybook

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build Storybook
        run: npm run build-storybook
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: storybook-static
```

## Custom Domain

### Vercel
1. Add domain in Vercel dashboard
2. Configure DNS records as instructed

### Netlify
1. Go to Domain settings in Netlify
2. Add custom domain and follow DNS instructions

## Analytics and Monitoring

### Storybook Analytics
Add to `.storybook/main.ts`:
```typescript
module.exports = {
  // ... other config
  addons: [
    '@storybook/addon-essentials',
    {
      name: '@storybook/addon-storysource',
      options: {
        rule: {
          include: [path.resolve(__dirname, '../src')],
        },
      },
    },
  ],
}
```

## Security Considerations

1. **Environment Variables**: Never commit secrets
2. **Dependencies**: Regularly update and audit
3. **HTTPS**: Always use HTTPS in production
4. **CSP**: Configure Content Security Policy headers

## Deployment Checklist

- Build passes locally (npm run build)
- Storybook builds successfully (npm run build-storybook)
- All components render correctly
- Accessibility tests pass
- Performance is acceptable
- Mobile responsiveness verified
- Dark mode works properly
- Documentation is complete
- Version is updated
- CHANGELOG is updated

## Troubleshooting

### Common Issues

1. **Build Failures**: Check TypeScript errors and dependencies
2. **Missing Assets**: Ensure all static files are included
3. **Routing Issues**: Configure proper base paths
4. **Performance**: Optimize bundle size and lazy loading

### Debug Commands

```bash
# Check bundle size
npm run build && npx bundlesize

# Analyze bundle
npm run build && npx webpack-bundle-analyzer dist

# Test production build locally
npm run build && npm run preview
```
