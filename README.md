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

This project is deployed to AWS using [SST](https://sst.dev/) (see `sst.config.ts`). SST provisions the Next.js site behind CloudFront, with static assets in S3.

### Prerequisites

- Node.js and `npm install` completed
- AWS credentials configured locally (e.g. `~/.aws/credentials` or `AWS_PROFILE` / `AWS_ACCESS_KEY_ID` env vars) with permission to manage CloudFront, S3, Lambda, and IAM
- The existing production S3 bucket (`clarence-webprofile-prod`) and CloudFront distribution (`E1X57TBRF98HT`) are referenced in `sst.config.ts`

### Deploy to production

```bash
npm run deploy
```

This runs `sst deploy --stage prod`. The `production` stage is marked `protect: true` and `removal: "retain"` in `sst.config.ts`, so resources will not be destroyed on stack removal.

### Deploy to a different stage

```bash
npx sst deploy --stage <stage-name>
```

Non-production stages use `removal: "remove"` and will tear down cleanly with `npx sst remove --stage <stage-name>`.

### Local development against SST

```bash
npx sst dev
```

This starts SST in live mode alongside the Next.js dev server.
