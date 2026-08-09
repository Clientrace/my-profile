This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy with SST

This project is deployed to AWS using [SST](https://sst.dev/) v3 (see `sst.config.ts`). The
`sst.aws.Nextjs` component builds the site with OpenNext and provisions everything it needs:
a Lambda server function, an S3 assets bucket, and a CloudFront distribution in front of both.
All of these are created and owned by the stack — there is nothing to pre-provision.

### Prerequisites

- Node.js, plus `npm install`
- AWS credentials configured locally (`~/.aws/credentials`, or `AWS_PROFILE` /
  `AWS_ACCESS_KEY_ID` env vars) with permission to manage CloudFront, S3, Lambda, and IAM

SST keeps its deployment state in an S3 bucket it creates on first run, so deploys from a
fresh checkout only need working credentials.

### Deploy to production

```bash
npm run deploy
```

This runs `sst deploy --stage prod`. On success SST prints the CloudFront URL for the stack.
No custom domain is configured, so the site is served from its CloudFront domain.

### Deploy to a different stage

```bash
npx sst deploy --stage <stage-name>
```

Each stage is a fully independent set of resources. Tear one down with
`npx sst remove --stage <stage-name>`.

### Local development against SST

```bash
npx sst dev
```

This starts SST in live mode alongside the Next.js dev server. Your personal stage name is
stored in `.sst/stage` (gitignored) and defaults to your username.

### Notes on the current config

- `sst.config.ts` guards `protect` and `removal: "retain"` on a stage named `production`, but
  `npm run deploy` deploys to `prod`. As written, the production deployment is **not**
  protected and `sst remove --stage prod` would delete it. Align the names before relying on
  that guard.
- The `bucket` and `cdk` options currently passed to `sst.aws.Nextjs` are not valid SST v3
  arguments (`cdk` is v2 syntax) and are silently ignored — SST creates its own bucket and
  distribution regardless. Use `transform` if you need to customise those resources.
- `deployment/` contains the previous `serverless-next.js` setup and is no longer used; it was
  superseded by the SST migration.
