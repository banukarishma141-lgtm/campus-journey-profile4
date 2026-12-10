import { redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";
import { z } from "zod";

import {
  education,
  facts,
  goals,
  portraitUrl,
  profile,
  resume,
  skills,
} from "@/content/portfolio.server";

import { passwordMatches } from "./gate.server";

// Built per call: env is injected per request on Workers. SameSite=None so the
// Lovable preview iframe keeps the cookie (it drops Lax cookies).
function sessionConfig() {
  return {
    password: process.env["SESSION_SECRET"]!,
    name: "site-gate",
    maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "none" as const, path: "/" },
  };
}

type GateSession = { unlocked?: boolean };

export const unlockSite = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string().max(500) }).parse(d))
  .handler(async ({ data }) => {
    const expected = process.env["SITE_PASSWORD"];
    if (!expected) return { ok: false as const, reason: "not-set" as const };
    if (!passwordMatches(data.password, expected)) {
      return { ok: false as const, reason: "wrong" as const };
    }
    const session = await useSession<GateSession>(sessionConfig());
    await session.update({ unlocked: true });
    return { ok: true as const };
  });

// The whole portfolio is produced here, behind the session check, so it never ships in the
// browser bundle.
export const getPortfolio = createServerFn({ method: "GET" }).handler(async () => {
  const session = await useSession<GateSession>(sessionConfig());
  if (!session.data.unlocked) throw redirect({ to: "/unlock" });
  return { profile, facts, education, skills, goals, portraitUrl, resume };
});

export const lockSite = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<GateSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});
