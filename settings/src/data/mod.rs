mod blacklist;
mod branding;
mod sharing;
mod users;
mod whitelist;

pub use blacklist::Blacklist;
pub use branding::Branding;
pub use sharing::Sharing;
pub use users::Users;
pub use whitelist::Whitelist;

use error::AppResult;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct Data {
    pub users: Users,
    #[serde(default)]
    pub sharing: Sharing,
    #[serde(default)]
    pub branding: Branding,
}

impl Data {
    pub fn to_vec(&self) -> AppResult<Vec<u8>> {
        let data = serde_json::to_string_pretty(self)?;

        Ok(data.as_bytes().to_vec())
    }
}

#[cfg(test)]
mod tests {
    use super::Data;

    #[test]
    fn settings_without_branding_keep_their_existing_shape() {
        let data: Data = serde_json::from_value(serde_json::json!({
            "users": {
                "allow_register": true,
                "enforce_email_activation": false
            }
        }))
        .unwrap();

        assert_eq!(data.branding.primary_color, "#A43144");
        assert!(data.branding.announcement.is_empty());
    }
}
