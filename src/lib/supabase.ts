/**
 * Minimal Supabase client wrapper using fetch.
 * Uses environment variables:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 *
 * This avoids the need for the @supabase/supabase-js package,
 * keeping the starter kit lightweight and quick to install.
 */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn(
    'Supabase environment variables are not defined. ' +
      'Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.'
  );
}

/**
 * Generic Supabase fetch helper.
 * Path can be 'rest' for REST API or 'graphql' for GraphQL.
 */
async function supabaseFetch(path: string, options: RequestInit = {}) {
  const url = new URL(path, SUPABASE_URL).toString();
  const headers = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...options.headers,
  };
  const response = await fetch(url, {
    ...options,
    headers,
  });
  return response;
}

/**
 * Get the Supabase REST client for a specific table.
 * Example: supabase.rest('profiles')
 */
export const supabase = {
  rest: {
    // Select rows, optionally filter by eq
    select: async (table: string, eq?: { column: string; value: string }) => {
      let query = `/rest/v1/${table}?select=*`;
      if (eq) {
        query += `&eq.${eq.column}=${encodeURIComponent(eq.value)}`;
      }
      return supabaseFetch(query);
    },

    // Insert a row
    insert: async (table: string, data: Record<string, unknown>) => {
      const body = JSON.stringify(data);
      return supabaseFetch(`/rest/v1/${table}`, {
        method: 'POST',
        body,
      });
    },

    // Update a row
    update: async (table: string, data: Record<string, unknown>, eq?: { column: string; value: string }) => {
      let query = `/rest/v1/${table}`;
      if (eq) {
        query += `?eq.${eq.column}=${encodeURIComponent(eq.value)}`;
      }
      return supabaseFetch(query, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    },

    // Delete a row
    delete: async (table: string, eq?: { column: string; value: string }) => {
      let query = `/rest/v1/${table}`;
      if (eq) {
        query += `?eq.${eq.column}=${encodeURIComponent(eq.value)}`;
      }
      return supabaseFetch(query, { method: 'DELETE' });
    },
  },

  // Auth helper: sign in with email/password
  auth: {
    signIn: async (email: string, password: string) => {
      const formData = new URLSearchParams();
      formData.append('email', email);
      formData.append('password', password);
      return supabaseFetch('/rest/v1/auth.signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData,
      });
    },

    signUp: async (email: string, password: string) => {
      const formData = new URLSearchParams();
      formData.append('email', email);
      formData.append('password', password);
      return supabaseFetch('/rest/v1/auth.signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData,
      });
    },
  },
};