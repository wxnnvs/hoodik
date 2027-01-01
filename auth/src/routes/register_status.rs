use actix_web::{route, web, HttpResponse};
use context::Context;
use error::AppResult;
use serde::Serialize;

#[derive(Serialize)]
struct RegisterStatus {
    allow_register: bool,
    branding: PublicBranding,
}

#[derive(Serialize)]
struct PublicBranding {
    app_name: String,
    logo_url: String,
    primary_color: String,
    login_banner: String,
    announcement: String,
}

/// Public flag the SPA uses to decide whether to render the registration form
/// and the "Create an Account" link on the login pages. Whitelist and blacklist
/// rules stay server-side; the response also includes public branding.
#[route("/api/auth/register/status", method = "GET")]
pub(crate) async fn register_status(context: web::Data<Context>) -> AppResult<HttpResponse> {
    let settings = context.settings.inner().await;
    let allow_register = settings.users.allow_register();
    let branding = PublicBranding {
        app_name: if settings.branding.app_name.trim().is_empty() {
            context.config.app.name.clone()
        } else {
            settings.branding.app_name.clone()
        },
        logo_url: settings.branding.logo_url.clone(),
        primary_color: settings.branding.primary_color.clone(),
        login_banner: settings.branding.login_banner.clone(),
        announcement: settings.branding.announcement.clone(),
    };

    Ok(HttpResponse::Ok().json(RegisterStatus {
        allow_register,
        branding,
    }))
}
