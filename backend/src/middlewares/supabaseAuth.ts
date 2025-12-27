import { Request, Response, NextFunction } from 'express';
import { getUserFromToken } from '../utils/supabase';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

declare global {
  namespace Express {
    interface Request { user?: any }
  }
}

export const supabaseAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';

    if (!token) return res.status(401).json({ error: 'No token' });

    // 1. Verify Supabase Token
    const supabaseUser = await getUserFromToken(token);
    if (!supabaseUser) return res.status(401).json({ error: 'Invalid token' });

    // 2. Sync with Prisma
    let dbUser = await prisma.user.findUnique({
      where: { id: supabaseUser.id }
    });

    if (!dbUser) {
      // Check for email conflict (Legacy User migration scenario)
      const existingEmail = await prisma.user.findUnique({
        where: { email: supabaseUser.email! }
      });

      if (existingEmail) {
        // If email matches but ID differs, we have a migration issue.
        // For now, we use the EXISTING user to preserve data/FKs.
        // The ID will NOT match Supabase ID, which might cause issues if frontend sends Supabase ID.
        // Ideally we should update the ID in DB, but that cascades.
        // We'll log it and proceed using the LOCAL user.
        console.warn(`User ID mismatch for ${supabaseUser.email}. using local ID.`);
        dbUser = existingEmail;
      } else {
        // Create new user with Supabase ID
        const metadata = supabaseUser.user_metadata || {};
        const name = metadata.name || metadata.full_name || supabaseUser.email?.split('@')[0] || 'User';

        dbUser = await prisma.user.create({
          data: {
            id: supabaseUser.id,
            email: supabaseUser.email!,
            name: name,
            // Default password placeholder (auth handled by Supabase)
            password: await import('bcryptjs').then(b => b.hash('supabase-auth', 10)),
            role: (metadata.role as string) || 'member', // Default to member for safety, or visitor
            avatar: metadata.avatar_url || metadata.picture,
            lastActiveAt: new Date(),
          }
        });
      }
    }

    // 3. Attach to Request
    req.user = dbUser;

    next();
  } catch (e) {
    console.error('Auth Error:', e);
    res.status(401).json({ error: 'Unauthorized' });
  }
};

