export interface Data {
  users: Users
  sharing: Sharing
  branding: Branding
  /**
   * Read-only deployment flag surfaced on the settings GET (not persisted).
   * When true the admin "send test email" card is hidden and its endpoint 403s.
   */
  mailer_disable_test?: boolean
}

export interface Branding {
  /** Empty uses the application name from APP_NAME or the built-in default. */
  app_name: string
  /** An HTTPS URL or a path relative to the application origin. */
  logo_url: string
  /** Six-digit hexadecimal CSS color. */
  primary_color: string
  login_banner: string
  announcement: string
}

export interface Users {
  quota_bytes?: number
  allow_register: boolean
  enforce_email_activation: boolean
  email_whitelist: WhitelistOrBlacklist
  email_blacklist: WhitelistOrBlacklist
}

/**
 * Admin kill switch for account-to-account sharing.
 * Flipping to `false` makes every `/api/shares/...` endpoint return
 * `503 sharing_disabled` and tells `/api/capabilities` to advertise
 * `sharing.enabled = false` so clients hide the UI fail-closed.
 * Existing share rows are preserved across toggles.
 */
export interface Sharing {
  enabled: boolean
  /** Cipher new uploads are encrypted with, advertised to clients via `/api/capabilities`. */
  default_cipher: string
  /** Cipher new public links are encrypted with, advertised as `link_cipher`. */
  link_cipher: string
}

export interface WhitelistOrBlacklist {
  rules: string[]
}
