export type UserType = 'individual' | 'organization' | 'admin';

export interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  organization: string;
  user_type: UserType;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  last_login: string | null;
}
