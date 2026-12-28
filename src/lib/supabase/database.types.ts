// Generated from the Supabase project's schema. Regenerate after changing tables.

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
      admins: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      apprenticeship_page: {
        Row: {
          about: Json
          business: Json
          closing: string
          id: boolean
          kitchen: Json
          overview: Json
          questions: Json
          updated_at: string
        }
        Insert: {
          about: Json
          business: Json
          closing?: string
          id?: boolean
          kitchen: Json
          overview: Json
          questions: Json
          updated_at?: string
        }
        Update: {
          about?: Json
          business?: Json
          closing?: string
          id?: boolean
          kitchen?: Json
          overview?: Json
          questions?: Json
          updated_at?: string
        }
        Relationships: []
      }
      checkouts: {
        Row: {
          created_at: string
          delivery: Json | null
          discount_code: string | null
          id: string
          items: Json
          label_fees: Json
          order_id: string | null
          status: string
          stripe_session_id: string | null
          total: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          delivery?: Json | null
          discount_code?: string | null
          id?: string
          items: Json
          label_fees?: Json
          order_id?: string | null
          status?: string
          stripe_session_id?: string | null
          total: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivery?: Json | null
          discount_code?: string | null
          id?: string
          items?: Json
          label_fees?: Json
          order_id?: string | null
          status?: string
          stripe_session_id?: string | null
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "checkouts_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          sender_ip: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          sender_ip?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          sender_ip?: string
        }
        Relationships: []
      }
      customer_prices: {
        Row: {
          customer_id: string
          price: number
          stock_item_id: string
        }
        Insert: {
          customer_id: string
          price: number
          stock_item_id: string
        }
        Update: {
          customer_id?: string
          price?: number
          stock_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_prices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_prices_stock_item_id_fkey"
            columns: ["stock_item_id"]
            isOneToOne: false
            referencedRelation: "stock_items"
            referencedColumns: ["id"]
          },
        ]
      }
      consignment_sales: {
        Row: {
          created_at: string
          id: string
          invoice_id: string | null
          order_line_id: string
          quantity: number
        }
        Insert: {
          created_at?: string
          id?: string
          invoice_id?: string | null
          order_line_id: string
          quantity: number
        }
        Update: {
          created_at?: string
          id?: string
          invoice_id?: string | null
          order_line_id?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "consignment_sales_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consignment_sales_order_line_id_fkey"
            columns: ["order_line_id"]
            isOneToOne: false
            referencedRelation: "order_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          contact: string | null
          created_at: string
          email: string | null
          id: string
          invoice_postage: boolean
          invoice_layout: string
          invoice_number_suffix: string | null
          invoice_variety: boolean
          payment_terms_days: number | null
          name: string
          next_invoice_number: number
          notes: string | null
          phone: string | null
          sale_or_return: boolean
          updated_at: string
        }
        Insert: {
          address?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          invoice_postage?: boolean
          invoice_layout?: string
          invoice_number_suffix?: string | null
          invoice_variety?: boolean
          payment_terms_days?: number | null
          name: string
          next_invoice_number?: number
          notes?: string | null
          phone?: string | null
          sale_or_return?: boolean
          updated_at?: string
        }
        Update: {
          address?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          invoice_postage?: boolean
          invoice_layout?: string
          invoice_number_suffix?: string | null
          invoice_variety?: boolean
          payment_terms_days?: number | null
          name?: string
          next_invoice_number?: number
          notes?: string | null
          phone?: string | null
          sale_or_return?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      delivery_options: {
        Row: {
          created_at: string
          description: string
          free_over: number | null
          id: string
          is_active: boolean
          name: string
          needs_address: boolean
          position: number
          price: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string
          free_over?: number | null
          id?: string
          is_active?: boolean
          name: string
          needs_address?: boolean
          position?: number
          price: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          free_over?: number | null
          id?: string
          is_active?: boolean
          name?: string
          needs_address?: boolean
          position?: number
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          body: string
          enabled: boolean
          key: string
          name: string
          position: number
          sent_when: string
          subject: string
          updated_at: string
        }
        Insert: {
          body: string
          enabled?: boolean
          key: string
          name: string
          position?: number
          sent_when: string
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string
          enabled?: boolean
          key?: string
          name?: string
          position?: number
          sent_when?: string
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      invoice_lines: {
        Row: {
          description: string
          id: string
          invoice_id: string
          position: number
          quantity: number
          unit_price: number | null
        }
        Insert: {
          description?: string
          id?: string
          invoice_id: string
          position?: number
          quantity?: number
          unit_price?: number | null
        }
        Update: {
          description?: string
          id?: string
          invoice_id?: string
          position?: number
          quantity?: number
          unit_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_settings: {
        Row: {
          abn: string
          address: string
          bank_account_name: string
          bank_account_number: string
          bank_name: string
          owner_name: string
          street_address: string
          bank_bsb: string
          business_name: string
          email: string
          id: boolean
          payable_to: string
          payment_terms_days: number
          phone: string
          updated_at: string
        }
        Insert: {
          abn?: string
          address?: string
          bank_account_name?: string
          bank_account_number?: string
          bank_name?: string
          owner_name?: string
          street_address?: string
          bank_bsb?: string
          business_name?: string
          email?: string
          id?: boolean
          payable_to?: string
          payment_terms_days?: number
          phone?: string
          updated_at?: string
        }
        Update: {
          abn?: string
          address?: string
          bank_account_name?: string
          bank_account_number?: string
          bank_name?: string
          owner_name?: string
          street_address?: string
          bank_bsb?: string
          business_name?: string
          email?: string
          id?: boolean
          payable_to?: string
          payment_terms_days?: number
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      discount_codes: {
        Row: {
          code: string
          created_at: string
          expires_on: string | null
          is_active: boolean
          max_uses: number | null
        }
        Insert: {
          code: string
          created_at?: string
          expires_on?: string | null
          is_active?: boolean
          max_uses?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          expires_on?: string | null
          is_active?: boolean
          max_uses?: number | null
        }
        Relationships: []
      }
      invoices: {
        Row: {
          bill_to: string
          created_at: string
          customer_id: string | null
          due_on: string
          emailed_at: string | null
          id: string
          issued_on: string
          notes: string | null
          number: number
          layout: string
          number_label: string | null
          number_suffix: string | null
          order_id: string | null
          paid_on: string | null
          seller: Json
          updated_at: string
        }
        Insert: {
          bill_to?: string
          created_at?: string
          customer_id?: string | null
          due_on: string
          emailed_at?: string | null
          id?: string
          issued_on: string
          notes?: string | null
          number: number
          layout?: string
          number_label?: string | null
          number_suffix?: string | null
          order_id?: string | null
          paid_on?: string | null
          seller: Json
          updated_at?: string
        }
        Update: {
          bill_to?: string
          created_at?: string
          customer_id?: string | null
          due_on?: string
          emailed_at?: string | null
          id?: string
          issued_on?: string
          notes?: string | null
          number?: number
          layout?: string
          number_label?: string | null
          number_suffix?: string | null
          order_id?: string | null
          paid_on?: string | null
          seller?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      label_layouts: {
        Row: {
          layout: Json
          size: string
          updated_at: string
        }
        Insert: {
          layout?: Json
          size: string
          updated_at?: string
        }
        Update: {
          layout?: Json
          size?: string
          updated_at?: string
        }
        Relationships: []
      }
      label_prints: {
        Row: {
          copies: number
          id: string
          label_id: string
          printed_at: string
          week: string
        }
        Insert: {
          copies: number
          id?: string
          label_id: string
          printed_at?: string
          week: string
        }
        Update: {
          copies?: number
          id?: string
          label_id?: string
          printed_at?: string
          week?: string
        }
        Relationships: [
          {
            foreignKeyName: "label_prints_label_id_fkey"
            columns: ["label_id"]
            isOneToOne: false
            referencedRelation: "labels"
            referencedColumns: ["id"]
          },
        ]
      }
      labels: {
        Row: {
          batch_code: string
          created_at: string
          back_file: string
          front_file: string
          stamps: Json
          stock_item_id: string | null
          id: string
          ingredient_notes: string
          ingredients: string
          layout: Json | null
          logo_file: string
          may_contain: string
          name: string
          nutrition: Json
          position: number
          serving_size: string
          servings_per_package: string
          section: string | null
          size: string
          updated_at: string
        }
        Insert: {
          batch_code?: string
          back_file?: string
          created_at?: string
          front_file?: string
          stamps?: Json
          stock_item_id?: string | null
          id?: string
          ingredient_notes?: string
          ingredients?: string
          layout?: Json | null
          logo_file?: string
          may_contain?: string
          name: string
          nutrition?: Json
          position?: number
          serving_size?: string
          servings_per_package?: string
          section?: string | null
          size: string
          updated_at?: string
        }
        Update: {
          back_file?: string
          batch_code?: string
          created_at?: string
          front_file?: string
          id?: string
          ingredient_notes?: string
          ingredients?: string
          layout?: Json | null
          logo_file?: string
          may_contain?: string
          name?: string
          stamps?: Json
          stock_item_id?: string | null
          nutrition?: Json
          position?: number
          serving_size?: string
          servings_per_package?: string
          section?: string | null
          size?: string
          updated_at?: string
        }
        Relationships: []
      }
      order_notes: {
        Row: {
          created_at: string
          done_week: string | null
          id: string
          note: string
          position: number
          week_start: string
        }
        Insert: {
          created_at?: string
          done_week?: string | null
          id?: string
          note: string
          position?: number
          week_start: string
        }
        Update: {
          created_at?: string
          done_week?: string | null
          id?: string
          note?: string
          position?: number
          week_start?: string
        }
        Relationships: []
      }
      order_lines: {
        Row: {
          id: string
          order_id: string
          quantity: number
          stock_item_id: string
          unit_price: number
        }
        Insert: {
          id?: string
          order_id: string
          quantity: number
          stock_item_id: string
          unit_price: number
        }
        Update: {
          id?: string
          order_id?: string
          quantity?: number
          stock_item_id?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_lines_stock_item_id_fkey"
            columns: ["stock_item_id"]
            isOneToOne: false
            referencedRelation: "stock_items"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          customer: string
          customer_id: string | null
          hidden: boolean
          id: string
          kind: string
          needed_by: string | null
          note: string | null
          sent_at: string | null
          ship_carrier: string | null
          ship_email: string | null
          ship_emailed_at: string | null
          ship_tracking: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          customer: string
          customer_id?: string | null
          hidden?: boolean
          id?: string
          kind?: string
          needed_by?: string | null
          note?: string | null
          sent_at?: string | null
          ship_carrier?: string | null
          ship_email?: string | null
          ship_emailed_at?: string | null
          ship_tracking?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer?: string
          customer_id?: string | null
          hidden?: boolean
          id?: string
          kind?: string
          needed_by?: string | null
          note?: string | null
          sent_at?: string | null
          ship_carrier?: string | null
          ship_email?: string | null
          ship_emailed_at?: string | null
          ship_tracking?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string
          id: string
          ingredients: string | null
          label: string
          label_image: string | null
          note: string | null
          position: number
          price: number
          product_id: string
          sold_out: boolean
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          ingredients?: string | null
          label: string
          label_image?: string | null
          note?: string | null
          position?: number
          price: number
          product_id: string
          sold_out?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          ingredients?: string | null
          label?: string
          label_image?: string | null
          note?: string | null
          position?: number
          price?: number
          product_id?: string
          sold_out?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          available_until: string | null
          subheading: string
          created_at: string
          description: Json
          id: string
          image: string
          ingredients_note: string | null
          is_published: boolean
          label_default_flavour: string | null
          label_size: string | null
          legacy_url_id: string | null
          option_name: string
          position: number
          slug: string
          subscription_discount: number | null
          subscription_interval: string | null
          title: string
          updated_at: string
        }
        Insert: {
          available_until?: string | null
          subheading?: string
          created_at?: string
          description?: Json
          id?: string
          image: string
          ingredients_note?: string | null
          is_published?: boolean
          label_default_flavour?: string | null
          label_size?: string | null
          legacy_url_id?: string | null
          option_name: string
          position?: number
          slug: string
          subscription_discount?: number | null
          subscription_interval?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          available_until?: string | null
          subheading?: string
          created_at?: string
          description?: Json
          id?: string
          image?: string
          ingredients_note?: string | null
          is_published?: boolean
          label_default_flavour?: string | null
          label_size?: string | null
          legacy_url_id?: string | null
          option_name?: string
          position?: number
          slug?: string
          subscription_discount?: number | null
          subscription_interval?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      receipts: {
        Row: {
          amount: number | null
          created_at: string
          email_id: string
          files: Json
          gst: number | null
          id: string
          note: string | null
          received_at: string
          sender: string | null
          subject: string
          updated_at: string
        }
        Insert: {
          amount?: number | null
          created_at?: string
          email_id: string
          files?: Json
          gst?: number | null
          id?: string
          note?: string | null
          received_at: string
          sender?: string | null
          subject?: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          email_id?: string
          files?: Json
          gst?: number | null
          id?: string
          note?: string | null
          received_at?: string
          sender?: string | null
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      sent_emails: {
        Row: {
          created_at: string
          error: string | null
          id: number
          order_id: string | null
          subject: string
          template: string
          to_email: string
        }
        Insert: {
          created_at?: string
          error?: string | null
          id?: never
          order_id?: string | null
          subject: string
          template: string
          to_email: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: never
          order_id?: string | null
          subject?: string
          template?: string
          to_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "sent_emails_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      site_promo: {
        Row: {
          banner_text: string
          banner_title: string
          enabled: boolean
          id: boolean
          product_id: string | null
          strip_text: string
          updated_at: string
        }
        Insert: {
          banner_text?: string
          banner_title?: string
          enabled?: boolean
          id?: boolean
          product_id?: string | null
          strip_text?: string
          updated_at?: string
        }
        Update: {
          banner_text?: string
          banner_title?: string
          enabled?: boolean
          id?: boolean
          product_id?: string | null
          strip_text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_promo_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_items: {
        Row: {
          base_chocolate: string | null
          chocolate_grams: number | null
          created_at: string
          has_varieties: boolean
          invoice_name: string | null
          id: string
          is_active: boolean
          is_extra: boolean
          name: string
          parent_id: string | null
          position: number
          product_id: string
          quantity: number
          section: string | null
          tracks_stock: boolean
          updated_at: string
          variant_id: string | null
          wholesale_price: number
        }
        Insert: {
          base_chocolate?: string | null
          chocolate_grams?: number | null
          created_at?: string
          has_varieties?: boolean
          invoice_name?: string | null
          id?: string
          is_active?: boolean
          is_extra?: boolean
          name: string
          parent_id?: string | null
          position?: number
          product_id: string
          quantity?: number
          section?: string | null
          tracks_stock?: boolean
          updated_at?: string
          variant_id?: string | null
          wholesale_price?: number
        }
        Update: {
          base_chocolate?: string | null
          chocolate_grams?: number | null
          created_at?: string
          has_varieties?: boolean
          invoice_name?: string | null
          id?: string
          is_active?: boolean
          is_extra?: boolean
          name?: string
          parent_id?: string | null
          position?: number
          product_id?: string
          quantity?: number
          section?: string | null
          tracks_stock?: boolean
          updated_at?: string
          variant_id?: string | null
          wholesale_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "stock_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: true
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          change: number
          created_at: string
          id: number
          order_id: string | null
          reason: string
          stock_item_id: string
        }
        Insert: {
          change: number
          created_at?: string
          id?: number
          order_id?: string | null
          reason: string
          stock_item_id: string
        }
        Update: {
          change?: number
          created_at?: string
          id?: number
          order_id?: string | null
          reason?: string
          stock_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_stock_item_id_fkey"
            columns: ["stock_item_id"]
            isOneToOne: false
            referencedRelation: "stock_items"
            referencedColumns: ["id"]
          },
        ]
      }
      week_made: {
        Row: {
          added: number
          made_at: string
          quantity: number
          stock_before: number
          stock_item_id: string
          week_start: string
        }
        Insert: {
          added?: number
          made_at?: string
          quantity?: number
          stock_before?: number
          stock_item_id: string
          week_start: string
        }
        Update: {
          made_at?: string
          quantity?: number
          stock_before?: number
          stock_item_id?: string
          week_start?: string
        }
        Relationships: []
      }
      week_notes: {
        Row: {
          note: string
          updated_at: string
          week_start: string
        }
        Insert: {
          note?: string
          updated_at?: string
          week_start: string
        }
        Update: {
          note?: string
          updated_at?: string
          week_start?: string
        }
        Relationships: []
      }
      web_orders: {
        Row: {
          address: string
          checkout_id: string
          delivery: string
          delivery_price: number
          email: string
          items: Json
          label_fees: Json
          name: string
          order_id: string
          paid_at: string
          phone: string
          received_emailed_at: string | null
          total: number
          update_emailed_at: string | null
        }
        Insert: {
          address?: string
          checkout_id: string
          delivery?: string
          delivery_price?: number
          email?: string
          items: Json
          label_fees?: Json
          name?: string
          order_id: string
          paid_at?: string
          phone?: string
          received_emailed_at?: string | null
          total: number
          update_emailed_at?: string | null
        }
        Update: {
          address?: string
          checkout_id?: string
          delivery?: string
          delivery_price?: number
          email?: string
          items?: Json
          label_fees?: Json
          name?: string
          order_id?: string
          paid_at?: string
          phone?: string
          received_emailed_at?: string | null
          total?: number
          update_emailed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "web_orders_checkout_id_fkey"
            columns: ["checkout_id"]
            isOneToOne: true
            referencedRelation: "checkouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "web_orders_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      workshop_variants: {
        Row: {
          created_at: string
          id: string
          label: string
          position: number
          price: number
          sold_out: boolean
          updated_at: string
          workshop_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          label: string
          position?: number
          price: number
          sold_out?: boolean
          updated_at?: string
          workshop_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          position?: number
          price?: number
          sold_out?: boolean
          updated_at?: string
          workshop_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workshop_variants_workshop_id_fkey"
            columns: ["workshop_id"]
            isOneToOne: false
            referencedRelation: "workshops"
            referencedColumns: ["id"]
          },
        ]
      }
      workshops: {
        Row: {
          created_at: string
          description: Json
          event_date: string | null
          id: string
          images: string[]
          is_published: boolean
          legacy_url_id: string | null
          option_name: string
          position: number
          slug: string
          sold_out: boolean
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: Json
          event_date?: string | null
          id?: string
          images?: string[]
          is_published?: boolean
          legacy_url_id?: string | null
          option_name: string
          position?: number
          slug: string
          sold_out?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: Json
          event_date?: string | null
          id?: string
          images?: string[]
          is_published?: boolean
          legacy_url_id?: string | null
          option_name?: string
          position?: number
          slug?: string
          sold_out?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      pod_add_made: { Args: { counts: Json }; Returns: undefined }
      pod_create_invoice: { Args: { order_id: string }; Returns: string }
      pod_create_manual_invoice: {
        Args: { customer: string; description: string; quantity: number; unit_price: number | null }
        Returns: string
      }
      pod_delete_order: { Args: { order_id: string }; Returns: undefined }
      pod_record_sale: { Args: { customer: string; kind: string; lines: Json; made?: boolean; note: string; price_list: string }; Returns: string }
      pod_save_order: {
        Args: { customer: string; lines: Json; needed_by: string | null; note: string | null; order_id: string | null }
        Returns: string
      }
      pod_save_invoice: {
        Args: {
          bill_to: string
          due_on: string
          invoice_id: string
          issued_on: string
          lines: Json
          notes: string
          number: number
        }
        Returns: undefined
      }
      pod_save_stock_take: { Args: { counts: Json }; Returns: undefined }
      pod_set_sold: { Args: { line: string; sold: number }; Returns: undefined }
      pod_invoice_sold: { Args: { customer: string }; Returns: string }
      pod_made: {
        Args: { week: string }
        Returns: { added: number; need_offset: number; quantity: number; stock_item_id: string }[]
      }
      pod_set_made: { Args: { item: string; made: number; week: string }; Returns: undefined }
      pod_set_week_made: { Args: { item: string; made: number; week: string }; Returns: undefined }
      pod_week_made: {
        Args: { week: string }
        Returns: { need_offset: number; quantity: number; stock_item_id: string }[]
      }
      pod_set_order_status: { Args: { order_id: string; status: string }; Returns: undefined }
      pod_undo_sale: { Args: { order_id: string }; Returns: undefined }
      receipts_cron_secret_matches: { Args: { secret: string }; Returns: boolean }
      record_web_order: {
        Args: {
          address: string
          checkout_id: string
          email: string
          name: string
          phone: string
          total: number
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
