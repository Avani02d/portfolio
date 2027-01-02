# Deployment

Vercel builds this repository. A push to `master` deploys to production; other branches get a preview address.

## Contact form: `RESEND_API_KEY`

1. In Resend, sign in with the address in `data/profile.ts` and create a key with **Sending access** only. The sender `onboarding@resend.dev` can deliver only to the account owner's own address.
2. In Vercel, open the portfolio project, then **Settings → Environment Variables**. Add `RESEND_API_KEY`, mark it **Sensitive**, and select **Production** (and **Preview** to try it before merging).
3. Redeploy. The homepage reads the key's presence when it is built, so saving the variable alone changes nothing.

Check it:

- The form button reads **Send message**. If it reads **Write in your email app**, the key was missing from that build.
- Send a real message. The form confirms it, and the email arrives with the visitor's address as the reply address.
- If sending fails, the form says so. The reason is in the Vercel function logs for `/api/contact`.

Never prefix the variable with `NEXT_PUBLIC_`, which would publish it.

## Bike Demand Predictor backend: `FRONTEND_ORIGINS`

This belongs to the **backend** project of the bike application, not to this one.

1. In Vercel, open that project, then **Settings → Environment Variables**, and edit `FRONTEND_ORIGINS`. If it does not exist, create it.
2. Keep every origin already in the value, and add the new one after a comma, without a trailing slash:
   `<existing origins>,https://bikedemandpredictor.avanidpoojary.tech`
3. Save for **Production** and redeploy the backend.

Check it:

```bash
curl -i -X OPTIONS https://backend-liard-one-41.vercel.app/predict \
  -H "Origin: https://bikedemandpredictor.avanidpoojary.tech" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: content-type"
```

Before the change this answers `400 Disallowed CORS origin`. Afterwards it answers `200` with an `access-control-allow-origin` header naming the site. Then open the site and run a prediction, and confirm that any older front-end address still works.

## Rollback

- **Fastest:** in Vercel, open **Deployments**, pick the previous production deployment and choose **Instant Rollback**.
- **In git:** revert the merge commit (`git revert -m 1 <merge commit>`) and push. Vercel deploys the result.

After an Instant Rollback, new pushes stop going live automatically until a deployment is promoted again.
