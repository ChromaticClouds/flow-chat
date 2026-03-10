import { api } from "@/services/api";

import type { UserSummary } from "@/features/auth/types";

export const meApi = () => api.get('user/me').json<UserSummary>();