const GITHUB_USERNAME = "spine-ctrl";

/**
 * Fetch the live public repository count for the profile.
 * Uses the GitHub REST API first and falls back to the ungh.cc mirror
 * when GitHub's unauthenticated rate limit has been reached.
 */
export async function fetchPublicRepoCount(): Promise<number | null> {
    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}`,
        );

        if (response.ok) {
            const data = (await response.json()) as {
                public_repos?: number;
            };

            if (typeof data.public_repos === "number") {
                return data.public_repos;
            }
        }
    } catch {
        // Fall through to the mirror below
    }

    try {
        const response = await fetch(
            `https://ungh.cc/users/${GITHUB_USERNAME}/repos`,
        );

        if (response.ok) {
            const data = (await response.json()) as { repos?: unknown[] };

            if (Array.isArray(data.repos)) {
                return data.repos.length;
            }
        }
    } catch {
        // Count is unavailable; the caller will keep its fallback value
    }

    return null;
}
