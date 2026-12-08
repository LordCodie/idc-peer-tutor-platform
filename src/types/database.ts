export type UserRole = "student" | "tutor" | "supervisor";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          role: UserRole;
          student_staff_number: string | null;
          university: string | null;
          course_tags: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          role?: UserRole;
          student_staff_number?: string | null;
          university?: string | null;
          course_tags?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string | null;
          student_staff_number?: string | null;
          university?: string | null;
          course_tags?: string[];
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      current_user_role: {
        Args: Record<PropertyKey, never>;
        Returns: UserRole | null;
      };
    };
    Enums: {
      app_role: UserRole;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
