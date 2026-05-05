import { getDatabase } from "@netlify/database";
import type { Config } from "@netlify/functions";
import { getUser } from "@netlify/identity";

const MATCH_THRESHOLD = 0.48;
const MAX_DESCRIPTOR_LENGTH = 256;

type FaceProfile = {
  identity_user_id: string;
  email: string;
  display_name: string | null;
  face_descriptor: number[] | string;
  updated_at?: string;
};

const json = (body: unknown, init?: ResponseInit) =>
  Response.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...(init?.headers || {}),
    },
  });

const normalizeDescriptor = (value: unknown) => {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_DESCRIPTOR_LENGTH) {
    throw new Error("A valid face descriptor is required.");
  }

  return value.map((entry) => {
    const numeric = Number(entry);
    if (!Number.isFinite(numeric)) {
      throw new Error("Face descriptor values must be numeric.");
    }
    return numeric;
  });
};

const parseStoredDescriptor = (value: number[] | string) => {
  const descriptor = Array.isArray(value) ? value : JSON.parse(value);
  return normalizeDescriptor(descriptor);
};

const distanceBetween = (candidate: number[], enrolled: number[]) => {
  if (candidate.length !== enrolled.length) {
    return Number.POSITIVE_INFINITY;
  }

  const sum = candidate.reduce((total, value, index) => {
    const difference = value - enrolled[index];
    return total + difference * difference;
  }, 0);

  return Math.sqrt(sum);
};

const getAction = (req: Request) => {
  const pathname = new URL(req.url).pathname;
  return pathname.split("/").filter(Boolean).pop();
};

export default async (req: Request) => {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed." }, { status: 405 });
  }

  const action = getAction(req);
  const db = getDatabase();

  try {
    if (action === "enroll") {
      const user = await getUser();
      if (!user) {
        return json({ error: "Sign in before enrolling face recognition." }, { status: 401 });
      }

      const body = await req.json();
      const descriptor = normalizeDescriptor(body?.descriptor);
      const identityUserId = String((user as any).id || "");
      const email = String((user as any).email || "").trim().toLowerCase();
      const displayName =
        (user as any).name ||
        (user as any).userMetadata?.full_name ||
        (user as any).userMetadata?.name ||
        (user as any).user_metadata?.full_name ||
        (user as any).user_metadata?.name ||
        null;

      if (!identityUserId || !email) {
        return json({ error: "The signed-in account could not be identified." }, { status: 401 });
      }

      const [profile] = await db.sql`
        INSERT INTO face_profiles (identity_user_id, email, display_name, face_descriptor, updated_at)
        VALUES (${identityUserId}, ${email}, ${displayName}, ${JSON.stringify(descriptor)}::jsonb, NOW())
        ON CONFLICT (identity_user_id)
        DO UPDATE SET
          email = EXCLUDED.email,
          display_name = EXCLUDED.display_name,
          face_descriptor = EXCLUDED.face_descriptor,
          updated_at = NOW()
        RETURNING email, display_name, updated_at
      `;

      return json({ enrolled: true, profile });
    }

    if (action === "verify") {
      const body = await req.json();
      const descriptor = normalizeDescriptor(body?.descriptor);
      const requestedEmail =
        typeof body?.email === "string" && body.email.trim()
          ? body.email.trim().toLowerCase()
          : null;

      if (!requestedEmail) {
        return json({ error: "Enter an email address before face verification." }, { status: 422 });
      }

      const profiles = await db.sql<FaceProfile>`
        SELECT identity_user_id, email, display_name, face_descriptor
        FROM face_profiles
        WHERE LOWER(email) = ${requestedEmail}
        LIMIT 1
      `;

      let bestMatch:
        | {
            email: string;
            displayName: string | null;
            distance: number;
          }
        | null = null;

      for (const profile of profiles) {
        const enrolledDescriptor = parseStoredDescriptor(profile.face_descriptor);
        const distance = distanceBetween(descriptor, enrolledDescriptor);

        if (!bestMatch || distance < bestMatch.distance) {
          bestMatch = {
            email: profile.email,
            displayName: profile.display_name,
            distance,
          };
        }
      }

      if (!bestMatch || bestMatch.distance > MATCH_THRESHOLD) {
        return json({ matched: false, message: "No enrolled face matched the camera scan." }, { status: 404 });
      }

      return json({
        matched: true,
        email: bestMatch.email,
        displayName: bestMatch.displayName,
        confidence: Number(Math.max(0, 1 - bestMatch.distance).toFixed(3)),
      });
    }

    return json({ error: "Unknown face recognition action." }, { status: 404 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Face recognition request failed.";
    return json({ error: message }, { status: 400 });
  }
};

export const config: Config = {
  path: "/api/face-recognition/:action",
};
