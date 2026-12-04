export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      author: {
        Row: {
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
        }
        Update: {
          id?: string
          name?: string
        }
        Relationships: []
      }
      book: {
        Row: {
          author_id: string
          cover_path: string | null
          description: string
          edition: number | null
          gender: Database["public"]["Enums"]["book_gender"]
          id: string
          isbn: string
          price: number | null
          status: Database["public"]["Enums"]["book_status"]
          subtitle: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          cover_path?: string | null
          description: string
          edition?: number | null
          gender: Database["public"]["Enums"]["book_gender"]
          id?: string
          isbn: string
          price?: number | null
          status: Database["public"]["Enums"]["book_status"]
          subtitle?: string | null
          title: string
        }
        Update: {
          author_id?: string
          cover_path?: string | null
          description?: string
          edition?: number | null
          gender?: Database["public"]["Enums"]["book_gender"]
          id?: string
          isbn?: string
          price?: number | null
          status?: Database["public"]["Enums"]["book_status"]
          subtitle?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "book_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "author"
            referencedColumns: ["id"]
          },
        ]
      }
      book_page: {
        Row: {
          book_id: string
          content: string
          id: string
          number: number
        }
        ComputedFields: never
        Insert: {
          book_id: string
          content: string
          id?: string
          number: number
        }
        Update: {
          book_id?: string
          content?: string
          id?: string
          number?: number
        }
        Relationships: [
          {
            foreignKeyName: "book_page_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "book"
            referencedColumns: ["id"]
          },
        ]
      }
      cart: {
        Row: {
          book_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          id?: string
        }
        Update: {
          book_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: true
            referencedRelation: "book"
            referencedColumns: ["id"]
          },
        ]
      }
      library: {
        Row: {
          book_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          id?: string
        }
        Update: {
          book_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "book"
            referencedColumns: ["id"]
          },
        ]
      }
      user: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      book_gender:
        | "TERROR"
        | "FANTASIA"
        | "FICCAO"
        | "ROMANCE"
        | "HISTÓRIA"
        | "POLITICA"
      book_status: "DISPONIVEL" | "COMPRADO" | "BAIXADO" | "INDISPONIVEL"
      FANTASIA: "Fantasia" | "#D8C9ED"
      FICCAO: "Ficção" | "#C8D9E8"
      HISTORIA: "História" | "#E8D8B9"
      POLITICA: "Política" | "#C8DCCF"
      ROMANCE: "Romance" | "#F2C6CE"
      TERROR: "Terror" | "#D8C5D0"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      book_gender: [
        "TERROR",
        "FANTASIA",
        "FICCAO",
        "ROMANCE",
        "HISTÓRIA",
        "POLITICA",
      ],
      book_status: ["DISPONIVEL", "COMPRADO", "BAIXADO", "INDISPONIVEL"],
      FANTASIA: ["Fantasia", "#D8C9ED"],
      FICCAO: ["Ficção", "#C8D9E8"],
      HISTORIA: ["História", "#E8D8B9"],
      POLITICA: ["Política", "#C8DCCF"],
      ROMANCE: ["Romance", "#F2C6CE"],
      TERROR: ["Terror", "#D8C5D0"],
    },
  },
} as const
