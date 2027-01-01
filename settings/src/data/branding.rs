use error::{AppResult, Error};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
pub struct Branding {
    pub app_name: String,
    pub logo_url: String,
    pub primary_color: String,
    pub login_banner: String,
    pub announcement: String,
}

impl Default for Branding {
    fn default() -> Self {
        Self {
            app_name: String::new(),
            logo_url: String::new(),
            primary_color: "#A43144".to_string(),
            login_banner: String::new(),
            announcement: String::new(),
        }
    }
}

impl Branding {
    pub fn validate(&self) -> AppResult<()> {
        if self.app_name.chars().count() > 80 {
            return Err(Error::as_validation("branding.app_name", "invalid"));
        }

        if self.logo_url.chars().count() > 2048
            || (!self.logo_url.is_empty()
                && !self.logo_url.starts_with("https://")
                && !(self.logo_url.starts_with('/') && !self.logo_url.starts_with("//")))
            || self.logo_url.chars().any(char::is_control)
        {
            return Err(Error::as_validation("branding.logo_url", "invalid"));
        }

        let color = self.primary_color.strip_prefix('#').unwrap_or_default();
        if color.len() != 6 || !color.bytes().all(|byte| byte.is_ascii_hexdigit()) {
            return Err(Error::as_validation("branding.primary_color", "invalid"));
        }

        if self.login_banner.chars().count() > 1000 {
            return Err(Error::as_validation("branding.login_banner", "invalid"));
        }

        if self.announcement.chars().count() > 1000 {
            return Err(Error::as_validation("branding.announcement", "invalid"));
        }

        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::Branding;

    #[test]
    fn branding_defaults_when_loading_older_settings() {
        let branding: Branding = serde_json::from_str("{}").unwrap();

        assert_eq!(branding.primary_color, "#A43144");
        assert!(branding.logo_url.is_empty());
    }

    #[test]
    fn validates_logo_urls_and_primary_colors() {
        let mut branding = Branding::default();
        branding.logo_url = "javascript:alert(1)".to_string();
        assert!(branding.validate().is_err());

        branding.logo_url = "/assets/logo.svg".to_string();
        assert!(branding.validate().is_ok());

        branding.primary_color = "#nothex".to_string();
        assert!(branding.validate().is_err());
    }
}
