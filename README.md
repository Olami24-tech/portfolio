# Cloud Engineering Portfolio

A Next.js portfolio showcasing my AWS projects in infrastructure automation, cloud migration, and identity and access management. I built the frontend with TypeScript and Tailwind CSS, provisioned the hosting with AWS CDK, and connected AWS Amplify Hosting to GitHub for continuous deployment.

[View the live portfolio](https://main.dwzoz20xl9zw2.amplifyapp.com)

## Featured projects

| Project | What it demonstrates |
| --- | --- |
| AWS Infrastructure CI/CD Pipeline | Validating CloudFormation templates on pull requests and deploying AWS stack updates with GitHub Actions after merge. |
| Tech Health Infrastructure Migration | Designing a migration from legacy infrastructure to AWS using VPC, EC2, and RDS. |
| StartupCo AWS IAM Security | Implementing role-based access, least privilege, and MFA using Terraform and CloudFormation. |

## How deployment works

```mermaid
flowchart LR
    A["GitHub main branch"] -->|Push triggers build| B["AWS Amplify Hosting"]
    B -->|Builds and publishes| C["Live portfolio"]
    D["AWS CDK"] -->|Provisions app and branch| B
```

The CDK stack lives in a separate infrastructure project. It configures the Amplify app and enables automatic builds for `main`. Amplify installs dependencies and runs `npm run build` from the root of this repository. The app uses Amplify's `WEB_COMPUTE` platform with `.next` as the build artifact directory.

I verified continuous deployment by pushing a small text change to `main` and checking that it appeared on the live site without a manual redeploy.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Edit `app/page.tsx` to update the portfolio content and put public assets such as the profile photo in `public/`.

To check the production build locally:

```bash
npm run build
```

## What I learned

A successful Next.js build can still fail to deploy if Amplify looks in the wrong artifact directory. My first build completed, but Amplify was configured to publish `portfolio/out`, which didn't exist. Changing the CDK build settings to `.next` for managed Next.js hosting resolved the failure.

### Verifying continuous deployment

I learned how to verify that a push to GitHub triggers an automatic deployment. I edited a project description, committed the change, and pushed it to the `main` branch. AWS Amplify automatically rebuilt and deployed the site. I confirmed the change on the live portfolio without triggering a manual redeployment.

### Debugging image paths

I initially passed a Windows file path to `next/image`, which caused an invalid image source error. I fixed it by moving my profile photo into the project's `public` folder and referencing it as `/Lekanola.jpg`. I verified that the photo loaded on the deployed Amplify site.

The default Amplify URL changes if the app is destroyed and recreated. Update the live link above after recreating the stack.